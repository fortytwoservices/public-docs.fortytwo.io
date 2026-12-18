# Limits

In order to avoid situations where large temporary or perment collection membership changes would remove a lot of group memberships from Entra ID, there are two types of available limits for group link connections. The limit is set per group link. There are no limits on the number of adds.

| Limit type | Description | Default value |
| - | - | - |
| Percentage removal | Most percentage of the members one synchronization may remove | 20% |
| Fixed number of removals | Most number of members one synchronization may remove | Disabled |

## Can you notify me when a group link is blocked by limits?

Yes, under **Workflows** you can define workflows that trigger when group links reach their removal limits:

![alt text](media/image-2.png)

## What to do when a synchronization reaches limits?

![alt text](media/image.png)

First you need to investigate why this happens. Have there been a large reorganization or similar? After you have verified that the group removals are indeed intentional, you can temporarily adjust the synchronization limits of the group link and click **Synchronize now** to make the membership update flow through.

![alt text](media/image-1.png)

Adjust the limits back when things are synchronized to Entra ID.

## But I have a lot of groups that have reached limits?

No worries, you can use [this API endpoint](https://docs.fortytwo.io/identity-universe/api/group-link/group-links/#replace-a-group-link-s-removal-limits) to update group link limits for hundred of groups, if you want.
