# Populate Entra or AD

There are two scripts here; use either the script in the [Entra](#populate-entra) section or [AD](#populate-active-directory) section to create your sample users. The [CSV file](#csv-file-with-employees) is the same for both scripts.

## Populate Entra

Here is a PowerShell script that will create your users in Entra. Replace the domain name in the script with you domain in the test environment.

**Usage:**

```PowerShell
.\New-EntraUsersFromCsv.ps1 -CsvPath .\users.csv
.\New-EntraUsersFromCsv.ps1 -CsvPath .\users.csv -Apply -TenantId '<tenant-id>'
```

### New-EntraUsersFromCsv.ps1

```PowerShell
#Requires -Version 5.1

<#
.SYNOPSIS
Previews or creates managed cloud-only Microsoft Entra ID users from CSV.

.DESCRIPTION
Preview is the default and performs no Microsoft Graph calls or directory writes.
Use -Apply with an explicit -TenantId to connect and create users. Existing users
are never updated. Exact existing UPNs are skipped.

The CSV must contain only firstname, lastname, and employeeID. Names and employee
IDs remain strings; leading zeroes in employeeID are preserved. The generated UPN
is a normalized first.last combined with the script-level $UpnSuffix configuration.
employeeID must be 1-64 letters, digits, periods, underscores, or hyphens.

Before use, replace the clearly marked contoso.com placeholder in $UpnSuffix with a
verified managed domain from the target tenant. Preview is allowed with the example
value, but -Apply is blocked until it is replaced. Federated suffixes can require
onPremisesImmutableId and are rejected because this script does not set it.

Accounts are disabled by default for safer onboarding. Use -EnableAccounts only
when your onboarding controls require immediate enablement. Bootstrap passwords
are generated with a cryptographically secure RNG, are unique within the run, and
are never printed, logged, or saved. An administrator must reset each password
through an approved onboarding process before credentials are handed to the user.

.PARAMETER CsvPath
Path to the input CSV.

.PARAMETER Apply
Creates users. Without this switch, the script only validates and previews locally.

.PARAMETER TenantId
Tenant GUID or verified tenant domain. Required with -Apply and passed explicitly
to Connect-MgGraph.

.PARAMETER EnableAccounts
Creates enabled accounts. The safer default is to create disabled accounts.

.EXAMPLE
CSV header and example row:
firstname,lastname,employeeID
Ana María,O'Neil,00127

.EXAMPLE
.\New-EntraUsersFromCsv.ps1 -CsvPath .\new-users.csv

.EXAMPLE
.\New-EntraUsersFromCsv.ps1 -CsvPath .\new-users.csv -Apply -TenantId 00000000-0000-0000-0000-000000000000

.NOTES
Prerequisites for -Apply:
  Install-Module Microsoft.Graph.Users -Scope CurrentUser
  Install-Module Microsoft.Graph.Authentication -Scope CurrentUser
  Delegated Microsoft Graph permission: User.ReadWrite.All

The signed-in operator must be authorized to create users. The required Graph
create-user fields accountEnabled, displayName, mailNickname, passwordProfile,
and userPrincipalName are supplied to New-MgUser -BodyParameter. employeeId,
givenName, and surname are also supplied.
#>

[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [ValidateNotNullOrEmpty()]
    [string] $CsvPath,

    [switch] $Apply,

    [string] $TenantId,

    [switch] $EnableAccounts
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# CONFIGURATION: Replace with a verified managed domain in your Microsoft Entra tenant.
$UpnSuffix = 'contoso.com'

function ConvertTo-UpnToken {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [AllowEmptyString()]
        [string] $Value
    )

    $normalized = $Value.Trim().Normalize([Text.NormalizationForm]::FormD)
    $builder = [Text.StringBuilder]::new()
    foreach ($character in $normalized.ToCharArray()) {
        if ([Globalization.CharUnicodeInfo]::GetUnicodeCategory($character) -ne
            [Globalization.UnicodeCategory]::NonSpacingMark) {
            [void] $builder.Append($character)
        }
    }

    $token = $builder.ToString().Normalize([Text.NormalizationForm]::FormC).ToLowerInvariant()
    $token = $token -replace '[^a-z0-9''_-]', ''
    return $token.Trim([char[]] @('.', '-', '_', "'"))
}

function New-CryptoPassword {
    [CmdletBinding()]
    param(
        [ValidateRange(16, 128)]
        [int] $Length = 24
    )

    $upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
    $lower = 'abcdefghijkmnopqrstuvwxyz'
    $digit = '23456789'
    $symbol = '!@#$%*-_=+?'
    $all = $upper + $lower + $digit + $symbol
    $rng = [Security.Cryptography.RandomNumberGenerator]::Create()

    try {
        function Get-SecureIndex {
            param([Parameter(Mandatory)][int] $Maximum)
            $limit = 256 - (256 % $Maximum)
            $buffer = [byte[]]::new(1)
            do {
                $rng.GetBytes($buffer)
            } while ($buffer[0] -ge $limit)
            return $buffer[0] % $Maximum
        }

        $characters = [Collections.Generic.List[char]]::new()
        foreach ($set in @($upper, $lower, $digit, $symbol)) {
            $characters.Add($set[(Get-SecureIndex -Maximum $set.Length)])
        }
        while ($characters.Count -lt $Length) {
            $characters.Add($all[(Get-SecureIndex -Maximum $all.Length)])
        }

        for ($index = $characters.Count - 1; $index -gt 0; $index--) {
            $swapIndex = Get-SecureIndex -Maximum ($index + 1)
            $temporary = $characters[$index]
            $characters[$index] = $characters[$swapIndex]
            $characters[$swapIndex] = $temporary
        }
        return -join $characters
    }
    finally {
        $rng.Dispose()
    }
}

function Test-UpnSuffix {
    param([Parameter(Mandatory)][string] $Value)
    return $Value -match '^(?=.{1,253}$)(?!-)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$'
}

$UpnSuffix = $UpnSuffix.Trim().ToLowerInvariant()
if (-not (Test-UpnSuffix -Value $UpnSuffix)) {
    throw "Configured `$UpnSuffix is not a valid DNS domain: $UpnSuffix"
}
if ($Apply -and $UpnSuffix -eq 'contoso.com') {
    throw "-Apply is blocked while `$UpnSuffix uses the contoso.com placeholder. Replace it with a verified managed tenant domain."
}
if (-not $Apply -and $UpnSuffix -eq 'contoso.com') {
    Write-Warning "Preview uses placeholder `$UpnSuffix 'contoso.com'. Replace it with a verified managed tenant domain before -Apply."
}

if ($Apply -and [string]::IsNullOrWhiteSpace($TenantId)) {
    throw '-TenantId is required when -Apply is specified.'
}
if ($Apply -and
    $TenantId -notmatch '^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$' -and
    -not (Test-UpnSuffix -Value $TenantId.Trim().ToLowerInvariant())) {
    throw '-TenantId must be a tenant GUID or DNS tenant domain.'
}
if (-not (Test-Path -LiteralPath $CsvPath -PathType Leaf)) {
    throw "CSV file not found: $CsvPath"
}

$rows = @(Import-Csv -LiteralPath $CsvPath)
if ($rows.Count -eq 0) {
    throw 'The CSV contains no data rows.'
}

$requiredColumns = @('firstname', 'lastname', 'employeeID')
$actualColumns = @($rows[0].PSObject.Properties.Name)
$missingColumns = @($requiredColumns | Where-Object { $_ -notin $actualColumns })
if ($missingColumns.Count -gt 0) {
    throw "Missing required CSV column(s): $($missingColumns -join ', ')"
}

$seenUpns = [Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
$seenEmployeeIds = [Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
$passwords = [Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
$prepared = [Collections.Generic.List[object]]::new()
$outcomes = [Collections.Generic.List[object]]::new()

for ($rowIndex = 0; $rowIndex -lt $rows.Count; $rowIndex++) {
    $rowNumber = $rowIndex + 2
    $row = $rows[$rowIndex]
    $firstName = [string] $row.firstname
    $lastName = [string] $row.lastname
    $employeeId = [string] $row.employeeID
    $errors = [Collections.Generic.List[string]]::new()

    foreach ($field in $requiredColumns) {
        if ([string]::IsNullOrWhiteSpace([string] $row.$field)) {
            $errors.Add("$field is required")
        }
    }

    $displayName = "$($firstName.Trim()) $($lastName.Trim())".Trim()
    $firstToken = ConvertTo-UpnToken -Value $firstName
    $lastToken = ConvertTo-UpnToken -Value $lastName
    $upn = "$firstToken.$lastToken@$UpnSuffix"

    if ($firstToken.Length -eq 0 -or $lastToken.Length -eq 0) {
        $errors.Add('firstname and lastname must contain characters usable in a UPN')
    }
    if ($employeeId -and $employeeId -notmatch '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$') {
        $errors.Add('employeeID must be 1-64 letters, digits, periods, underscores, or hyphens')
    }
    if ("$firstToken.$lastToken".Length -gt 64 -or
        $upn.Length -gt 113 -or
        $upn -notmatch '^[a-z0-9][a-z0-9''_-]*\.[a-z0-9][a-z0-9''_-]*@[^@]+$') {
        $errors.Add('generated UPN is invalid or exceeds 113 characters')
    }
    if ($employeeId -and -not $seenEmployeeIds.Add($employeeId)) {
        $errors.Add("duplicate employeeID in CSV: $employeeId")
    }
    if ($firstToken -and $lastToken -and -not $seenUpns.Add($upn)) {
        $errors.Add("duplicate generated UPN in CSV: $upn")
    }

    if ($errors.Count -gt 0) {
        $outcomes.Add([pscustomobject]@{
            Row        = $rowNumber
            UPN        = $upn
            EmployeeID = $employeeId
            Outcome    = 'Invalid'
            Detail     = $errors -join '; '
        })
        continue
    }

    $prepared.Add([pscustomobject]@{
        Row         = $rowNumber
        FirstName   = $firstName
        LastName    = $lastName
        EmployeeID  = $employeeId
        DisplayName = $displayName
        UPN         = $upn
        MailNickname = "$firstToken.$lastToken"
    })
}

if (-not $Apply) {
    foreach ($user in $prepared) {
        $outcomes.Add([pscustomobject]@{
            Row        = $user.Row
            UPN        = $user.UPN
            EmployeeID = $user.EmployeeID
            Outcome    = 'Preview'
            Detail     = "Would create '$($user.DisplayName)' (account enabled: $([bool] $EnableAccounts))"
        })
    }
}
else {
    Import-Module Microsoft.Graph.Authentication
    Import-Module Microsoft.Graph.Users
    Connect-MgGraph -TenantId $TenantId -Scopes 'User.ReadWrite.All' -NoWelcome

    foreach ($user in $prepared) {
        try {
            $escapedUpn = $user.UPN.Replace("'", "''")
            $existing = @(Get-MgUser -Filter "userPrincipalName eq '$escapedUpn'" -Top 1 -Property Id,UserPrincipalName)
            if ($existing.Count -gt 0) {
                $outcomes.Add([pscustomobject]@{
                    Row        = $user.Row
                    UPN        = $user.UPN
                    EmployeeID = $user.EmployeeID
                    Outcome    = 'Skipped'
                    Detail     = 'Exact UPN already exists; no update performed'
                })
                continue
            }

            do {
                $password = New-CryptoPassword
            } while (-not $passwords.Add($password))

            $body = @{
                accountEnabled    = [bool] $EnableAccounts
                displayName       = $user.DisplayName
                givenName         = $user.FirstName
                surname           = $user.LastName
                employeeId        = $user.EmployeeID
                mailNickname      = $user.MailNickname
                userPrincipalName = $user.UPN
                passwordProfile   = @{
                    password                      = $password
                    forceChangePasswordNextSignIn = $true
                }
            }

            $null = New-MgUser -BodyParameter $body
            $outcomes.Add([pscustomobject]@{
                Row        = $user.Row
                UPN        = $user.UPN
                EmployeeID = $user.EmployeeID
                Outcome    = 'Created'
                Detail     = "Account enabled: $([bool] $EnableAccounts); bootstrap password not displayed or saved"
            })
        }
        catch {
            $outcomes.Add([pscustomobject]@{
                Row        = $user.Row
                UPN        = $user.UPN
                EmployeeID = $user.EmployeeID
                Outcome    = 'Error'
                Detail     = $_.Exception.Message
            })
        }
        finally {
            $password = $null
            $body = $null
        }
    }
}

$outcomes |
    Sort-Object Row |
    Format-Table -AutoSize -Wrap |
    Out-Host

$invalidCount = @($outcomes | Where-Object Outcome -eq 'Invalid').Count
$createdCount = @($outcomes | Where-Object Outcome -eq 'Created').Count
$skippedCount = @($outcomes | Where-Object Outcome -eq 'Skipped').Count
$errorCount = @($outcomes | Where-Object Outcome -eq 'Error').Count
$previewCount = @($outcomes | Where-Object Outcome -eq 'Preview').Count

Write-Host ("Summary: Preview={0} Created={1} Skipped={2} Invalid={3} Errors={4}" -f
    $previewCount, $createdCount, $skippedCount, $invalidCount, $errorCount)

if ($invalidCount -gt 0 -or $errorCount -gt 0) {
    exit 1
}

```

## Populate Active Directory

Here is a PowerShell script that will create your users in Active Directory. Replace the domain name and TargetOU in the script with you domain information in the test environment.

**Usage:**

```PowerShell
.\New-ADUsersFromCsv.ps1 -CsvPath .\users.csv
.\New-ADUsersFromCsv.ps1 -CsvPath .\users.csv -Apply
```

### New-ADUsersFromCsv.ps1

```PowerShell
#Requires -Version 5.1

<#
.SYNOPSIS
Previews or creates disabled on-premises Active Directory users from CSV.

.DESCRIPTION
Preview is the default and has no Active Directory module dependency, directory
lookups, or writes. Use -Apply to validate the configured OU on a writable domain
controller, check for conflicts, and create disabled users. Existing objects are
never modified, and no groups are assigned.

The CSV must contain firstname, lastname, and employeeID. Values are imported as
strings, so leading zeroes in employeeID are preserved. DisplayName and CN are
"First Last". The UPN is a normalized first.last plus the script-level
$UpnSuffix. The deterministic sAMAccountName is first initial plus normalized
last name; long values are shortened to 13 characters plus a hyphen and a
six-character SHA-256 suffix. It never silently changes to claim an existing
person's account.

Before -Apply, replace both illustrative configuration values near the top:
  $UpnSuffix = 'contoso.com'
  $TargetOU  = 'OU=New Users,DC=contoso,DC=com'

Optionally set $PreferredServer to a writable domain controller FQDN, or pass
-Server. Otherwise the script discovers a writable DC for the domain represented
by $TargetOU. OU validation, conflict checks, and creates all use that same DC.

Accounts are always created disabled and without a password. No password is
generated, printed, or logged. After completing approved onboarding, an
administrator should set a password with Set-ADAccountPassword and then enable
the account with Enable-ADAccount.

Conflict checks cover the target AD domain for exact userPrincipalName,
sAMAccountName, and employeeID values, plus the target OU for an exact CN. They
do not search trusted domains or other forests. All CSV rows are preflighted
before any create; a lookup error blocks the entire create phase.

.PARAMETER CsvPath
Path to the input CSV.

.PARAMETER Apply
Creates users. Without this switch, the script validates and previews locally.

.PARAMETER Server
Optional writable domain controller FQDN. Overrides $PreferredServer.

.EXAMPLE
CSV header and example row:
firstname,lastname,employeeID
Ana María,O'Neil,00127

.EXAMPLE
.\New-ADUsersFromCsv.ps1 -CsvPath .\new-users.csv

.EXAMPLE
.\New-ADUsersFromCsv.ps1 -CsvPath .\new-users.csv -Apply

.EXAMPLE
.\New-ADUsersFromCsv.ps1 -CsvPath .\new-users.csv -Apply -Server dc01.contoso.com

.NOTES
Prerequisites for -Apply:
  - Windows PowerShell 5.1 or a compatible PowerShell environment.
  - ActiveDirectory module from RSAT: AD DS and AD LDS Tools.
    Windows client (run elevated):
      Add-WindowsCapability -Online -Name Rsat.ActiveDirectory.DS-LDS.Tools~~~~0.0.1.0
    Windows Server (run elevated):
      Install-WindowsFeature -Name RSAT-AD-Tools -IncludeAllSubFeature
  - Network access to AD DS and delegated permission to create users only in
    $TargetOU. Domain-wide read access is needed for conflict checks.

Microsoft Learn references:
  https://learn.microsoft.com/powershell/module/activedirectory/new-aduser
  https://learn.microsoft.com/powershell/module/activedirectory/get-aduser
  https://learn.microsoft.com/windows-server/administration/install-remote-server-administration-tools
#>

[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [ValidateNotNullOrEmpty()]
    [string] $CsvPath,

    [switch] $Apply,

    [string] $Server
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# CONFIGURATION: Replace both illustrative values before using -Apply.
$UpnSuffix = 'contoso.com'
$TargetOU = 'OU=New Users,DC=contoso,DC=com'

# OPTIONAL: Set to a writable DC FQDN, or leave blank for writable-DC discovery.
$PreferredServer = ''

function ConvertTo-AccountToken {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [AllowEmptyString()]
        [string] $Value
    )

    $normalized = $Value.Trim().Normalize([Text.NormalizationForm]::FormD)
    $builder = [Text.StringBuilder]::new()
    foreach ($character in $normalized.ToCharArray()) {
        if ([Globalization.CharUnicodeInfo]::GetUnicodeCategory($character) -ne
            [Globalization.UnicodeCategory]::NonSpacingMark) {
            [void] $builder.Append($character)
        }
    }

    $token = $builder.ToString().Normalize([Text.NormalizationForm]::FormC).ToLowerInvariant()
    $token = $token -replace '[^a-z0-9_-]', ''
    return $token.Trim([char[]] @('-', '_'))
}

function Get-ShortHash {
    [CmdletBinding()]
    param([Parameter(Mandatory)][string] $Value)

    $sha256 = [Security.Cryptography.SHA256]::Create()
    try {
        $bytes = [Text.Encoding]::UTF8.GetBytes($Value)
        $hash = $sha256.ComputeHash($bytes)
        return ([BitConverter]::ToString($hash) -replace '-', '').Substring(0, 6).ToLowerInvariant()
    }
    finally {
        $sha256.Dispose()
    }
}

function New-SamAccountName {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)][string] $FirstToken,
        [Parameter(Mandatory)][string] $LastToken,
        [Parameter(Mandatory)][string] $StableKey
    )

    $base = "$($FirstToken.Substring(0, 1))$LastToken"
    if ($base.Length -le 20) {
        return $base
    }

    return "$($base.Substring(0, 13))-$(Get-ShortHash -Value $StableKey)"
}

function ConvertTo-LdapFilterValue {
    [CmdletBinding()]
    param([Parameter(Mandatory)][AllowEmptyString()][string] $Value)

    $builder = [Text.StringBuilder]::new()
    foreach ($character in $Value.ToCharArray()) {
        switch ([int] $character) {
            0 { [void] $builder.Append('\00') }
            40 { [void] $builder.Append('\28') }
            41 { [void] $builder.Append('\29') }
            42 { [void] $builder.Append('\2a') }
            92 { [void] $builder.Append('\5c') }
            default { [void] $builder.Append($character) }
        }
    }
    return $builder.ToString()
}

function Test-UpnSuffix {
    param([Parameter(Mandatory)][string] $Value)
    return $Value -match '^(?=.{1,253}$)(?!-)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$'
}

function Get-DomainDnsFromDistinguishedName {
    [CmdletBinding()]
    param([Parameter(Mandatory)][string] $DistinguishedName)

    $matches = [regex]::Matches($DistinguishedName, '(?i)(?:^|,)\s*DC=([^,]+)')
    if ($matches.Count -lt 2) {
        throw "Configured `$TargetOU does not contain a valid domain DN: $DistinguishedName"
    }
    return (($matches | ForEach-Object { $_.Groups[1].Value.Trim() }) -join '.').ToLowerInvariant()
}

$UpnSuffix = $UpnSuffix.Trim().ToLowerInvariant()
$TargetOU = $TargetOU.Trim()
$Server = $Server.Trim()
$PreferredServer = $PreferredServer.Trim()

if (-not (Test-UpnSuffix -Value $UpnSuffix)) {
    throw "Configured `$UpnSuffix is not a valid DNS domain: $UpnSuffix"
}
if ([string]::IsNullOrWhiteSpace($TargetOU)) {
    throw 'Configured $TargetOU cannot be blank.'
}

$usingPlaceholder = $UpnSuffix -eq 'contoso.com' -or
    $TargetOU -eq 'OU=New Users,DC=contoso,DC=com'
if ($Apply -and $usingPlaceholder) {
    throw '-Apply is blocked while $UpnSuffix or $TargetOU uses an illustrative contoso placeholder.'
}
if (-not $Apply -and $usingPlaceholder) {
    Write-Warning 'Preview uses illustrative $UpnSuffix/$TargetOU values. Replace both before -Apply.'
}
if (-not (Test-Path -LiteralPath $CsvPath -PathType Leaf)) {
    throw "CSV file not found: $CsvPath"
}

$rows = @(Import-Csv -LiteralPath $CsvPath)
if ($rows.Count -eq 0) {
    throw 'The CSV contains no data rows.'
}

$requiredColumns = @('firstname', 'lastname', 'employeeID')
$actualColumns = @($rows[0].PSObject.Properties.Name)
$missingColumns = @($requiredColumns | Where-Object { $_ -notin $actualColumns })
if ($missingColumns.Count -gt 0) {
    throw "Missing required CSV column(s): $($missingColumns -join ', ')"
}

$candidates = [Collections.Generic.List[object]]::new()
$outcomes = [Collections.Generic.List[object]]::new()

for ($rowIndex = 0; $rowIndex -lt $rows.Count; $rowIndex++) {
    $rowNumber = $rowIndex + 2
    $row = $rows[$rowIndex]
    $firstName = ([string] $row.firstname).Trim()
    $lastName = ([string] $row.lastname).Trim()
    $employeeId = ([string] $row.employeeID).Trim()
    $errors = [Collections.Generic.List[string]]::new()

    foreach ($field in $requiredColumns) {
        if ([string]::IsNullOrWhiteSpace([string] $row.$field)) {
            $errors.Add("$field is required")
        }
    }

    $firstToken = ConvertTo-AccountToken -Value $firstName
    $lastToken = ConvertTo-AccountToken -Value $lastName
    $displayName = "$firstName $lastName".Trim()
    $localPart = "$firstToken.$lastToken"
    $upn = "$localPart@$UpnSuffix"
    $sam = ''

    if ($firstToken.Length -eq 0 -or $lastToken.Length -eq 0) {
        $errors.Add('firstname and lastname must contain ASCII letters or digits usable in account names')
    }
    else {
        $sam = New-SamAccountName -FirstToken $firstToken -LastToken $lastToken -StableKey "$localPart|$employeeId"
    }
    if ($employeeId -and $employeeId -notmatch '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$') {
        $errors.Add('employeeID must be 1-64 letters, digits, periods, underscores, or hyphens')
    }
    if ($localPart.Length -gt 64 -or $upn.Length -gt 113 -or
        $upn -notmatch '^[a-z0-9][a-z0-9_-]*\.[a-z0-9][a-z0-9_-]*@[^@]+$') {
        $errors.Add('generated UPN is invalid or exceeds 113 characters')
    }
    if ($sam -and ($sam.Length -gt 20 -or $sam -notmatch '^[a-z0-9_-]+$')) {
        $errors.Add('generated sAMAccountName is invalid or exceeds 20 characters')
    }
    if ($displayName.Length -gt 64) {
        $errors.Add('DisplayName/CN exceeds the conservative 64-character limit')
    }

    $candidates.Add([pscustomobject]@{
        Row         = $rowNumber
        FirstName   = $firstName
        LastName    = $lastName
        EmployeeID  = $employeeId
        DisplayName = $displayName
        UPN         = $upn
        Sam         = $sam
        Errors      = $errors
    })
}

foreach ($property in @('UPN', 'Sam', 'EmployeeID')) {
    $duplicates = @(
        $candidates |
            Where-Object { -not [string]::IsNullOrWhiteSpace([string] $_.$property) } |
            Group-Object -Property $property |
            Where-Object Count -gt 1
    )
    foreach ($duplicate in $duplicates) {
        foreach ($candidate in $duplicate.Group) {
            $candidate.Errors.Add("duplicate proposed $property in CSV: $($duplicate.Name)")
        }
    }
}

$prepared = [Collections.Generic.List[object]]::new()
foreach ($candidate in $candidates) {
    if ($candidate.Errors.Count -gt 0) {
        $outcomes.Add([pscustomobject]@{
            Row        = $candidate.Row
            UPN        = $candidate.UPN
            Sam        = $candidate.Sam
            EmployeeID = $candidate.EmployeeID
            Outcome    = 'Invalid'
            Detail     = $candidate.Errors -join '; '
        })
    }
    else {
        $prepared.Add($candidate)
    }
}

if (-not $Apply) {
    foreach ($user in $prepared) {
        $outcomes.Add([pscustomobject]@{
            Row        = $user.Row
            UPN        = $user.UPN
            Sam        = $user.Sam
            EmployeeID = $user.EmployeeID
            Outcome    = 'Preview'
            Detail     = "Would create disabled '$($user.DisplayName)' in '$TargetOU' without a password"
        })
    }
}
else {
    Import-Module ActiveDirectory

    $targetDomain = Get-DomainDnsFromDistinguishedName -DistinguishedName $TargetOU
    $requestedServer = if ($Server) { $Server } elseif ($PreferredServer) { $PreferredServer } else { '' }

    if ($requestedServer) {
        $dc = Get-ADDomainController -Identity $requestedServer -Server $targetDomain -ErrorAction Stop
        if ($dc.IsReadOnly) {
            throw "Configured domain controller is read-only: $requestedServer"
        }
        if ($dc.Domain -ne $targetDomain) {
            throw "Domain controller '$($dc.HostName)' serves '$($dc.Domain)', not TargetOU domain '$targetDomain'."
        }
    }
    else {
        $dc = Get-ADDomainController -Discover -Writable -DomainName $targetDomain -ErrorAction Stop
    }
    $boundServer = [string] $dc.HostName

    $domain = Get-ADDomain -Identity $targetDomain -Server $boundServer -ErrorAction Stop
    $ou = Get-ADOrganizationalUnit -Identity $TargetOU -Server $boundServer -ErrorAction Stop
    if ($ou.DistinguishedName -ne $TargetOU) {
        throw "Validated OU DN does not exactly match configured `$TargetOU: $($ou.DistinguishedName)"
    }

    Write-Host "Validated target OU on writable DC '$boundServer'."
    $eligible = [Collections.Generic.List[object]]::new()
    $lookupFailed = $false

    foreach ($user in $prepared) {
        try {
            $upnFilter = ConvertTo-LdapFilterValue -Value $user.UPN
            $samFilter = ConvertTo-LdapFilterValue -Value $user.Sam
            $employeeFilter = ConvertTo-LdapFilterValue -Value $user.EmployeeID
            $conflicts = @(
                Get-ADUser `
                    -LDAPFilter "(|(userPrincipalName=$upnFilter)(sAMAccountName=$samFilter)(employeeID=$employeeFilter))" `
                    -SearchBase $domain.DistinguishedName `
                    -SearchScope Subtree `
                    -Properties userPrincipalName, sAMAccountName, employeeID `
                    -Server $boundServer `
                    -ErrorAction Stop
            )

            $cnFilter = ConvertTo-LdapFilterValue -Value $user.DisplayName
            $cnConflicts = @(
                Get-ADObject `
                    -LDAPFilter "(name=$cnFilter)" `
                    -SearchBase $TargetOU `
                    -SearchScope OneLevel `
                    -Server $boundServer `
                    -ErrorAction Stop
            )

            $reasons = [Collections.Generic.List[string]]::new()
            if (@($conflicts | Where-Object UserPrincipalName -eq $user.UPN).Count -gt 0) {
                $reasons.Add('exact UPN already exists in the target domain')
            }
            if (@($conflicts | Where-Object SamAccountName -eq $user.Sam).Count -gt 0) {
                $reasons.Add('exact sAMAccountName already exists in the target domain')
            }
            if (@($conflicts | Where-Object EmployeeID -eq $user.EmployeeID).Count -gt 0) {
                $reasons.Add('exact employeeID already exists in the target domain')
            }
            if ($cnConflicts.Count -gt 0) {
                $reasons.Add('exact CN/Name already exists directly in the target OU')
            }

            if ($reasons.Count -gt 0) {
                $outcomes.Add([pscustomobject]@{
                    Row        = $user.Row
                    UPN        = $user.UPN
                    Sam        = $user.Sam
                    EmployeeID = $user.EmployeeID
                    Outcome    = 'Conflict'
                    Detail     = $reasons -join '; '
                })
            }
            else {
                $eligible.Add($user)
            }
        }
        catch {
            $lookupFailed = $true
            $outcomes.Add([pscustomobject]@{
                Row        = $user.Row
                UPN        = $user.UPN
                Sam        = $user.Sam
                EmployeeID = $user.EmployeeID
                Outcome    = 'LookupError'
                Detail     = $_.Exception.Message
            })
        }
    }

    if ($lookupFailed) {
        foreach ($user in $eligible) {
            $outcomes.Add([pscustomobject]@{
                Row        = $user.Row
                UPN        = $user.UPN
                Sam        = $user.Sam
                EmployeeID = $user.EmployeeID
                Outcome    = 'Blocked'
                Detail     = 'No create attempted because at least one directory lookup failed'
            })
        }
    }
    else {
        foreach ($user in $eligible) {
            try {
                New-ADUser `
                    -Name $user.DisplayName `
                    -Path $TargetOU `
                    -SamAccountName $user.Sam `
                    -GivenName $user.FirstName `
                    -Surname $user.LastName `
                    -DisplayName $user.DisplayName `
                    -EmployeeID $user.EmployeeID `
                    -UserPrincipalName $user.UPN `
                    -Enabled $false `
                    -Server $boundServer `
                    -ErrorAction Stop

                $outcomes.Add([pscustomobject]@{
                    Row        = $user.Row
                    UPN        = $user.UPN
                    Sam        = $user.Sam
                    EmployeeID = $user.EmployeeID
                    Outcome    = 'Created'
                    Detail     = 'Disabled account created without a password; set password and enable through approved onboarding'
                })
            }
            catch {
                $outcomes.Add([pscustomobject]@{
                    Row        = $user.Row
                    UPN        = $user.UPN
                    Sam        = $user.Sam
                    EmployeeID = $user.EmployeeID
                    Outcome    = 'Error'
                    Detail     = $_.Exception.Message
                })
            }
        }
    }
}

$outcomes |
    Sort-Object Row |
    Format-Table -AutoSize -Wrap |
    Out-Host

$previewCount = @($outcomes | Where-Object Outcome -eq 'Preview').Count
$createdCount = @($outcomes | Where-Object Outcome -eq 'Created').Count
$conflictCount = @($outcomes | Where-Object Outcome -eq 'Conflict').Count
$invalidCount = @($outcomes | Where-Object Outcome -eq 'Invalid').Count
$blockedCount = @($outcomes | Where-Object Outcome -in @('Blocked', 'LookupError')).Count
$errorCount = @($outcomes | Where-Object Outcome -eq 'Error').Count

Write-Host ("Summary: Preview={0} Created={1} Conflicts={2} Invalid={3} Blocked={4} Errors={5}" -f
    $previewCount, $createdCount, $conflictCount, $invalidCount, $blockedCount, $errorCount)

if ($invalidCount -gt 0 -or $conflictCount -gt 0 -or $blockedCount -gt 0 -or $errorCount -gt 0) {
    exit 1
}

```

## CSV file with employees

Save as users.csv

```csv
EmployeeId,FirstName,LastName
E10099,Abbie,Spencer
E10100,Lee,Sperry
E10101,Megan,Parker
E10102,Olivia,Perry
E10103,Emily,Sutton
E10104,Chloe,Harper
E10105,Lily,Warren
E10106,Grace,Porter
E10107,Emma,Sawyer
E10108,Sophie,Palmer
E10109,Liam,Anderson
E10110,Noah,Bennett
E10111,Oliver,Carter
E10112,Elijah,Cooper
```
