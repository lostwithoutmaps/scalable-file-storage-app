const awsconfig = {
  Auth: {
    Cognito: {
      region: "us-east-1",
      userPoolId: "us-east-1_2ExQltBf2",
      userPoolClientId: "2n69b07v1de5c8437185vd82g4",
      loginWith: {
        email: true,
        username: false,
      },
    },
  },
};

export default awsconfig;
