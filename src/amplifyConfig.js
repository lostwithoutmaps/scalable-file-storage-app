// src/amplifyConfig.js
import { Amplify } from "aws-amplify";

export function configureAmplify() {
  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: "us-east-1_2ExQItBf2",
        userPoolClientId: "2n69b07v1de5c8437185vd82g4",
        identityPoolId:
          "us-east-1:2602116f-3b56-4d33-9aab-faad5c03465a",

        // how users log in – email is fine because you’re using Hosted UI
        loginWith: {
          email: true,
        },

        // we only care about signed-in users for this app
        allowGuestAccess: false,
      },
    },

    // No Storage section needed because we pass bucket in options
  });
}
