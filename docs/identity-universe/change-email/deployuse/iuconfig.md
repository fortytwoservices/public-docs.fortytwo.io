# Configure Identity Universe

## Create email and account patterns

Navigate to **Change email** and **Collection patterns**.

![Collection patterns](../media/collectionpatterns.png)

You can either create patterns manually from the [design](../plandesign/patterns.md) you created earlier with **+Add patterns** or add pre-configured pattern templates with **+Add from template**.

When you add patterns from a template, make sure to fill out your domain name and not leave it blank. If you create the patterns with a blank domain, they cannot be used when creating new users in outbound synchronization. The **{currentsuffix}** placeholder can only be used for existing users.

![Add domin when using template](../media/template-withdomain.png)

Select each group of users that should have different email patterns using collections.

Then add all email address patterns and account name patterns and save.

## Enable email address history and account name history

Navigate to **Settings** and, if you want history to be stored, enable these settings.

![Settings enabled](../media/settings.png)

If you enable this setting, it will read your Entra tenant and populate history information with already existing users.
