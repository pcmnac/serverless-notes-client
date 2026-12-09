import { Amplify } from 'aws-amplify';

/** Wires Amplify v6 to the Cognito pools, the uploads bucket and the notes API. */
export function configureAmplify(config) {
  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: config.userPoolId,
        userPoolClientId: config.userPoolClientId,
        identityPoolId: config.identityPoolId,
        // Every API call is signed with the signed-in user's identity credentials.
        allowGuestAccess: false,
      },
    },
    Storage: { S3: { bucket: config.bucket, region: config.region } },
    API: {
      REST: { notes: { endpoint: config.apiUrl, region: config.region } },
    },
  });
}
