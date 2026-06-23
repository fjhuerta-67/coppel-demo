# Coppel Demo Project

This project demonstrates a simple authentication module and includes tests to verify its functionality.

## Authentication Module

The authentication module is defined in [app.js](file:///Users/fjhuerta/Desktop/coppel-demo/app.js). It exposes a function `loginUsuario(email, password)` which checks the credentials of a user and returns a status along with a token upon successful login.

## Requirements

- **Node.js**: Version 12 or higher is recommended to run the system.

## How to Run Local Tests

To execute the local test suite, run the following command:

```bash
node test.js
```

## File Structure

- **[app.js](file:///Users/fjhuerta/Desktop/coppel-demo/app.js)**: Contains the core authentication logic, including the `loginUsuario` function.
- **[test.js](file:///Users/fjhuerta/Desktop/coppel-demo/test.js)**: Test script to verify the correct behavior of the authentication function.
