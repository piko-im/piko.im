# Company details

The facts only Aryan can supply. Fill a value in on the right of the colon
and the placeholders on the policy pages get replaced with it.

Nothing reads this file at runtime. It is not imported, not built and not
served, so it has no effect on page weight or speed. Once the values are
final they get typed straight into the pages (`server/legal.py`, `COMPANY`)
and this file is the record of what was given.

Fill anything you know. Leave the rest blank.

```
legal_name:            
registered_address:    
support_email:         
support_phone:         
grievance_name:        
grievance_role:        
grievance_email:       
grievance_phone:       
jurisdiction_city:     
gst:                   
```

What each one is:

| field | what it fills |
| --- | --- |
| `legal_name` | The registered legal entity name. It has to match the name on the Razorpay account character for character. |
| `registered_address` | The registered address, street, locality, city, state and PIN code. Razorpay rejects a city-only address, the PIN is required. |
| `support_email` | A support email on the piko.im domain, for example `support@piko.im`. |
| `support_phone` | A phone number someone actually answers, with country code. |
| `grievance_name` | Name of the grievance officer, as the IT Rules 2021 ask for. |
| `grievance_role` | That person's designation, for example "Founder" or "Grievance Officer". |
| `grievance_email` | Grievance email address. It can be the same as the support email. |
| `grievance_phone` | Grievance phone number. It can be the same as the support phone. |
| `jurisdiction_city` | The city whose courts hear disputes, named in the terms. Usually where the business is registered. |
| `gst` | Either "prices include GST" or "GST is added at checkout". One of the two. |

Current state on the live site: all ten are visible on the pages as
bracketed placeholders, so nothing is claimed that has not been supplied.
