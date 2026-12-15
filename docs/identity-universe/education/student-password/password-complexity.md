# Password complexity

For the student password functionality, it is possible to target password complexities using [collections](../../collections/index.md) of org units. When a teacher or delegated person navigates to an org unit, the following method is used to determine available password complexities:

```
IF the org unit has one or more collections targeted by password complexities
    Return the unique values from all targeted collections
ELSE
    Return two default complexities "Word & number" and "Complex"
```

## Example complexity configuration

![alt text](media/image-11.png)