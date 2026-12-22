---
description: Import any data into IAM Core by uploading a ZIP file of CSV files, one connector object type per file.
---

# CSV files

A file upload based connector for systems without an API or a dedicated connector. You export the data as CSV files, zip them and upload the ZIP file. Every CSV file becomes its own connector object type, and every row an object with all its columns as attributes. Uploading requires [setting up file upload](./fileupload.md).

## How the files are read

| Rule | Behaviour |
| - | - |
| Object type | The file name without extension, in lower case. `user.csv` and `User.csv` both give object type `user`. |
| Attributes | Every column, with the header as attribute name and the cell as a string value. |
| External id | The column named `externalid`, else the column named `id`, else the first column. Names match regardless of case. |
| Delimiter | Detected per file from the header line (comma, semicolon, tab or pipe), unless the `delimiter` input sets one. |
| Encoding | UTF-8, unless the `encoding` input sets another. See [Encodings](#encodings). |
| Folders | CSV files in subfolders of the ZIP file are imported too. Other files, and the `__MACOSX` folder macOS adds to ZIP files, are ignored. |

Given a ZIP file with these three files, the connector space gets the object types `user`, `department` and `membership`:

::::tabs
:::tab[user.csv]

```text
externalId,firstName,lastName,email,department,employeeNumber
u-1001,Ada,Lovelace,ada.lovelace@example.com,d-10,1001
u-1002,Alan,Turing,alan.turing@example.com,d-20,1002
```

\
The external id comes from the `externalId` column: `u-1001` and `u-1002`.
:::
:::tab[department.csv]

```text
id;name;parentId
d-1;Acme;
d-10;Engineering;d-1
d-20;Research;d-1
```

\
No `externalid` column, so the external id comes from `id`. The semicolons are detected automatically.
:::
:::tab[membership.csv]

```text
externalId,userId,departmentId,role
u-1001_d-10,u-1001,d-10,member
u-1002_d-20,u-1002,d-20,manager
```

\
Neither `userId` nor `departmentId` is unique on its own, so the file has an `externalId` column that combines them.
:::
::::

## Configuration inputs

| Input | Required | Description |
| - | - | - |
| clientid | Yes | Client ID of the app registration allowed to upload the file. |
| delimiter | Yes | `auto` (detect per file), `comma`, `semicolon`, `tab` or `pipe`. |
| encoding | Yes | `utf8`, `utf8bom`, `latin1`, `windows-1252` or `ansi`. See [Encodings](#encodings). |

:::tip[Check which templates your tenant has]
Templates are enabled per tenant, so run `Get-IAMCoreConnectorTemplate` to confirm this one is available to you and to see the exact inputs it expects.
:::

### Encodings

| Value | Reads files as |
| - | - |
| `utf8` | UTF-8. A byte order mark (BOM), if present, is skipped. |
| `utf8bom` | UTF-8 with BOM. Reads exactly like `utf8`, offered for export tools that name it so. |
| `latin1` | ISO-8859-1. Has æøå, but not € ‘ ’ “ ” – —, which come out as invisible control characters. |
| `windows-1252` | The Western European Windows code page, which Excel on Norwegian Windows uses for "CSV" files. Latin-1 plus € ‘ ’ “ ” – —. Prefer it over `latin1` unless the file is known to be strict ISO-8859-1. |
| `ansi` | The ANSI code page of the machine running the connector. The connector log shows which one was used. |

With the wrong encoding, æøå come out garbled, such as `Ã¸` for `ø` when a UTF-8 file is read as `windows-1252`. In Excel, **Save as** > **CSV UTF-8** gives a file that `utf8` reads correctly.

## Creating a connector using PowerShell

:::note
You must first run `Connect-IAMCore`, as described in [the documentation](../api/iamcoreadmin-module.md).
:::

```powershell
$Connector = New-IAMCoreConnector `
    -Name "CSV" `
    -TemplateId csv `
    -Configuration @{
        clientid  = "your-app-reg-clientid"
        delimiter = "auto"
        encoding  = "utf8"
    }

Write-Host "Created with id $($Connector.id)"
```

## Uploading the CSV files

Each import reads the latest uploaded ZIP file only, so every upload must hold all the CSV files, not just the ones that changed. A file left out of an upload gives no objects of its type in that import.

::::steps

### Set up file upload

Follow [File upload](./fileupload.md): create the app registration, give it the **iam-core.connector-data.readwrite.self** permission and set up certificate authentication. Use the client ID of that app registration as `clientid` on the connector.

### Prepare the CSV files

Put the CSV files in one folder, one file per object type. Check that each file:

- has a header row, with every column named once
- has a column with a unique value per row: `externalid`, `id` or the first column
- uses the same delimiter on every line

### Zip and upload

Save this script as `upload-csv.ps1`, fill in the placeholders and run it. It zips every CSV file in the folder and uploads the ZIP file.

```powershell
[CmdletBinding()]
param (
    [Parameter(Mandatory = $false)]
    [ValidateScript({ Test-Path $_ -PathType Container })]
    [string] $Folder = 'PLACEHOLDER_FOLDER_WITH_CSV_FILES',

    [Parameter(Mandatory = $false)]
    [ValidatePattern("^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$")]
    [string] $ConnectorId = 'PLACEHOLDER_CONNECTOR_ID'
)

Import-Module Fortytwo.IAM.Core.Connector

Add-EntraIDClientCertificateAccessTokenProfile `
    -TenantId "PLACEHOLDER_TENANT_ID" `
    -ClientId "PLACEHOLDER_CLIENT_ID" `
    -Thumbprint "PLACEHOLDER_THUMBPRINT" `
    -Scope "https://api.fortytwo.io/.default" `
    -Name Connector
Connect-Connector -ConnectorId $ConnectorId -AccessTokenProfile Connector

$CsvFiles = @(Get-ChildItem -Path $Folder -Filter *.csv -File)
if ($CsvFiles.Count -eq 0) {
    throw "No CSV files in $Folder"
}

$ZipFile = Join-Path -Path ([System.IO.Path]::GetTempPath()) -ChildPath "csv-upload-$([guid]::NewGuid()).zip"
try {
    Compress-Archive -Path $CsvFiles.FullName -DestinationPath $ZipFile
    Send-ConnectorFile -Path $ZipFile -Verbose
    Write-ConnectorVerbose -Text "$($env:COMPUTERNAME): Uploaded $($CsvFiles.Count) CSV file(s): $($CsvFiles.Name -join ', ')"
}
catch {
    Write-ConnectorError -Text "$($env:COMPUTERNAME): CSV upload failed: $_" -InnerException $_ -Throw
}
finally {
    Remove-Item -Path $ZipFile -Force -ErrorAction SilentlyContinue
}
```

To keep IAM Core up to date, schedule the script to run after each export, for example with Windows Task Scheduler.

### Check the connector log

After the next import, the connector log has a line per file, such as `user.csv: read 2 rows with 6 columns as object type 'user', external id from column 'externalId'`. Check that each file got the object type and external id column you expected.

::::

## What the import skips or stops on

The connector log explains every row it skips. It names rows by external id or row number, never by cell value, so no personal data ends up in the log.

| Situation | Result |
| - | - |
| A row has an empty external id | The row is skipped, with a warning. |
| An external id appears more than once in a file | The first row is imported, the others are skipped, with a warning. |
| A file has a header but no rows | The object type is imported without objects, with a warning. |
| The ZIP file holds no CSV files | The import stops with an error. |
| Two files give the same object type, such as `a/user.csv` and `b/User.csv` | The import stops with an error. Rename one of them. |
| A file cannot be read, such as one with two columns of the same name | The import stops with an error. |
| The `delimiter` or `encoding` input has an unknown value | The import stops with an error before the file is downloaded. |

The import stops rather than skipping a broken file, so a broken upload never looks like one where every object was removed.

## Example sync rules

The attributes are the column headers, so the sync rules depend on the files you upload. These examples fit the `user.csv` and `department.csv` above.

### User

```powershell
$InboundAttributeFlows = @(
    @{
        '$type'             = "string"
        targetAttributeName = "anchor1"
        value               = @{
            '$type' = "externalid"
        }
        joinPriority        = 1
    }

    @{
        '$type'             = "string"
        targetAttributeName = "displayName"
        value               = @{
            '$type' = "join"
            inputs  = @(
                @{
                    '$type'   = "attribute"
                    attribute = "firstName"
                }

                @{
                    '$type' = "constant"
                    value   = " "
                }

                @{
                    '$type'   = "attribute"
                    attribute = "lastName"
                }
            )
        }
    }

    @{
        '$type'             = "string"
        targetAttributeName = "firstName"
        value               = @{
            '$type'   = "attribute"
            attribute = "firstName"
        }
    }

    @{
        '$type'             = "string"
        targetAttributeName = "lastName"
        value               = @{
            '$type'   = "attribute"
            attribute = "lastName"
        }
    }
)

New-IAMCoreSyncRule `
    -ConnectorId $Connector.Id `
    -Name "$($Connector.Name) - user" `
    -InboundAttributeFlows $InboundAttributeFlows `
    -ProvisioningEnabled $true `
    -CoreObjectType Identity `
    -ConnectorObjectType user `
    -Priority 2100
```

### Department

```powershell
$InboundAttributeFlows = @(
    @{
        '$type'             = "string"
        targetAttributeName = "anchor5"
        value               = @{
            '$type' = "externalid"
        }
        joinPriority        = 1
    }

    @{
        '$type'             = "string"
        targetAttributeName = "displayName"
        value               = @{
            '$type'   = "attribute"
            attribute = "name"
        }
    }

    @{
        '$type'             = "reference"
        targetAttributeName = "parent"
        value               = @{
            '$type'             = "asreference"
            objectType          = "department"
            referencedAttribute = "id"
            input               = @{
                '$type'   = "attribute"
                attribute = "parentId"
            }
        }
    }
)

New-IAMCoreSyncRule `
    -ConnectorId $Connector.Id `
    -Name "$($Connector.Name) - department" `
    -InboundAttributeFlows $InboundAttributeFlows `
    -ProvisioningEnabled $true `
    -CoreObjectType OrgUnit `
    -ConnectorObjectType department `
    -Priority 2200
```
