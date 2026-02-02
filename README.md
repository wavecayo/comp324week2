# Form page with accessible feedback!! (Week 2)

## What the form is for
This page demonstrates an accessible account signup form that provides clear, per-field validation feedback to users.

## Inputs and validation rules
The form includes three inputs:

Name  
Required and must be at least 2 characters long.

Email  
Required and must be in a valid email format (for example, name@example.com).

Password  
Required and must be at least 8 characters long.

Validation is enforced using both HTML attributes and JavaScript so errors are caught consistently.

## How feedback is presented
Each input has its own error message that appears directly below the field and explains how to fix the problem.  
When a field is invalid, it is marked with aria-invalid and linked to its error and help text using aria-describedby.  
On a successful submit, a confirmation message appears below the submit button using role="status".  
If the form is submitted with errors, the page does not refresh and focus moves to the first invalid field.

## DevTools insight used
I used the Elements panel to verify that labels were correctly connected to inputs and that aria-invalid and aria-describedby were added and removed as validation changed. I also used the Console to confirm that preventDefault() was working and the form was not refreshing on submit.
