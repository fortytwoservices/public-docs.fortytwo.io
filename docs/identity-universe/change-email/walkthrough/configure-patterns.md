# Configure patterns

This section can be read together with the [Plan and Design](../plandesign/patterns.md) section to understand patterns.

## Enable history

We will start by enabling email and account name history.

- Under **Change email**, navigate to **Settings** and enable Email address history and Account name history.
- Click **Save**.

![Email and account name history enabled](../media/settings.png)

## Configure collection patterns

In this guide, we will add the patterns manually for employees. For consultants, we will use a JSON.

Navigate to collection patterns and click **+ Add patterns**. In **Collection**, select **Employees – All**.

### Email address patterns

Enter the following patterns in order. Under **Used for**, select **sign-in name only**. Click **+add email address pattern** to add one additional row. As you add them, note how the names would be generated with the sample user provided. In the table, replace the domain name with your own domain.

- {firstname1}.{lastname1}@fabrikamonline.com
- {firstname1}.{firstname2,1}.{lastname1}@fabrikamonline.com
- {firstname1}.{lastname1}.{lastname2}@fabrikamonline.com

Then add the following with **alias only** under **used for**.

- {firstname1}.{lastname1}@fabrikam.online
- {firstname1}.{lastname1}@fabrikamonline.eu

![email and alias patterns](./media/emailpatterns.png)

If you do not have any additional domains, add any dummy domain. You can still see in the UI what would happen even if you do not have more than one domain.

### Account name patterns

- {firstname1,1}{lastname-1,4}
- {firstname1,2}{lastname-1,3}
- {firstname1,3}{lastname-1,2}
- {firstname1,4}{lastname-1,1}
- {firstname1,1}{lastname-1,5}
- {firstname1,1}{lastname-1,4}2
- {firstname1,1}{lastname-1,4}3

![account name patterns](./media/accountnamepatterns.png)

**Save** your patterns.

## Patterns for consultants

Click **+Add patterns** and under collections select **Consultants – All**.

Change from **Editor** to **JSON** and paste the following into the window. Look at the result in the Editor and save the rule.

```JSON
{
  "enabled": true,
  "patternEntries": [
    {
      "pattern": "{firstname1}.{lastname1}.ext@fabrikamonline.com",
      "priority": 10,
      "use": "SignInNameOnly"
    },
    {
      "pattern": "{firstname1}.{firstname2,1}.{lastname1}.ext@fabrikamonline.com",
      "priority": 20,
      "use": "SignInNameOnly"
    },
    {
      "pattern": "{firstname1}.{lastname1}.{lastname2}.ext@fabrikamonline.com",
      "priority": 30,
      "use": "SignInNameOnly"
    },
    {
      "pattern": "{firstname1}.{lastname1}.ext@fabrikam.online",
      "priority": 40,
      "use": "AliasOnly"
    },
    {
      "pattern": "{firstname1}.{lastname1}.ext@fabrikamonline.eu",
      "priority": 50,
      "use": "AliasOnly"
    }
  ],
  "accountNamePatternEntries": [
    {
      "pattern": "x-{firstname1,1}{lastname-1,4}",
      "priority": 10
    },
    {
      "pattern": "x-{firstname1,2}{lastname-1,3}",
      "priority": 20
    },
    {
      "pattern": "x-{firstname1,3}{lastname-1,2}",
      "priority": 30
    },
    {
      "pattern": "x-{firstname1,4}{lastname-1,1}",
      "priority": 40
    },
    {
      "pattern": "x-{firstname1,1}{lastname-1,5}",
      "priority": 50
    },
    {
      "pattern": "x-{firstname1,1}{lastname-1,4}2",
      "priority": 60
    },
    {
      "pattern": "x-{firstname1,1}{lastname-1,4}3",
      "priority": 70
    }
  ]
}
```
