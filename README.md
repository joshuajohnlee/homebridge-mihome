<p align="center">
  <img src="branding/mihome-logo.png" width="200">
  <img src="https://github.com/homebridge/branding/raw/master/logos/homebridge-wordmark-logo-vertical.png" width="150">
</p>

This version of the plugin has been forked from (jamesrodda's version)[https://github.com/jamesrodda/homebridge-mihomegateway] with a view to providing new updates.

# Installation
1. Install Homebridge using: `npm install -g homebridge`
2. Install this plugin using: `npm install -g homebridge-mihomegateway`
3. Update your configuration file. See the sample below.

# Updating
- `npm update -g homebridge-mihomegateway`

## Sample Configuration
```json
"platforms": [{
    "name": "MiHome Gateway",
    "platform": "MiHomeGateway",
    "username": "",
    "password": ""
}]
```
- `name` - a friendly label for the MiHome gateway
- `platform` - must be set to **MiHomeGateway**
- `username` - call the [register user service](https://mihome4u.co.uk/docs/api-documentation/users-api/sign-up-a-new-user) to create a new api user
- `password` - the password you used to register with (your password is only used for one initial authentication call - subsequent calls will use the api key obtained during authentication)
- `token` - [optional] the api key token obtained during authentication
- `baseUrl` - [optional] an override for the MiHome API URL


## Credits
- jamesrodda for [homebridge-mihomegateway](https://github.com/jamesrodda/homebridge-mihomegateway) which I have based this version on
- Adrian Rudman for [homebridge-platform-wemo](https://github.com/rudders/homebridge-platform-wemo) which jamesrodda based the original plugin on
