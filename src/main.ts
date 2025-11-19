import { App, Environment, Stack, Tags } from 'aws-cdk-lib/core';
import { CreatePost } from './components/create-post';
import { Data } from './components/data';
import { GetPost } from './components/get-post';
import { Network } from './components/network';
import { Api } from './constructs/api';

const app = new App({
  postCliContext: {
    '@aws-cdk/core:validationReportJson': true,
  },
});

Tags.of(app).add('owner', 'chall');

const envName = process.env.ENVIRONMENT ?? 'dev';

let region;
switch (envName) {
  case 'dev':
    region = 'us-east-2';
    break;
  case 'stg':
    region = 'us-east-1';
    break;
  default:
    throw new Error(`unsupported environment: ${envName}`);
}
const env: Environment = {
  account: '616138583583',
  region,
};

// -------------------------------------------------------------------
// -------------------------Data Stack-------------------------------
// -------------------------------------------------------------------
// Stack containing my stateful resources. Enabled extra protection
const datastore = new Stack(app, `DataStack-${envName}`, {
  terminationProtection: true,
  env,
});

const table = new Data(datastore, 'PostsTable', {});

// -----------------------------------------------------------
// --------------------App Stack------------------------------
// -----------------------------------------------------------
// Contains resources for my application. This includes the VPC, but could also
// not include the VPC
const appStack = new Stack(app, `AppStack-${envName}`, { env });
const network = new Network(appStack, 'Network', {});

// ------------Create Rest API-------------------
const api = new Api(appStack, 'Api', { vpc: network.cluster.vpc });

// ---------------------Create an ECS Service-----------------------
new GetPost(appStack, 'GetPost', {
  api,
  cluster: network.cluster,
  table,
});

// -------------------Create a Lambda Service-----------------------
new CreatePost(appStack, 'CreatePost', {
  api,
  table,
});

app.synth();
