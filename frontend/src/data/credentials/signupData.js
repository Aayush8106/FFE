export const signupData = {
  title: "Create Your Account",
  description: "Sign up to start hosting your media.",

  fields: [
    {
      id: 1,
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter your name",
    },
    {
      id: 2,
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "Enter your email",
    },
    {
      id: 3,
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "Create a password",
      showToggle: true
    },
    {
      id: 4,
      name: "confirmPassword",
      label: "Confirm Password",
      type: "password",
      placeholder: "Confirm your password",
      showToggle: true
    },{
      id: 5,
      name: "phone",
      label: "Phone Number",
      type: "tel",
      maxLength: 10,
      inputMode: "numeric",
      placeholder: "Enter your phone number",
    },
  ],

  submitButton: "Create Account",
  footerText: "Already have an account?",
  footerLink: "Login",
};