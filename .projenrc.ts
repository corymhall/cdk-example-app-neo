import { awscdk } from 'projen';
import { NodePackageManager, Transform } from 'projen/lib/javascript';
import { EcsAutoDiscover, LambdaAutoDiscover } from './projenrc/auto-discover';
const alphaVersion = '^2.223.0-alpha.0';
const project = new awscdk.AwsCdkTypeScriptApp({
  cdkVersion: '2.223.0',
  defaultReleaseBranch: 'main',
  release: false,
  buildWorkflow: false,
  depsUpgrade: false,
  githubOptions: {
    mergify: false,
    pullRequestLint: false,
  },
  name: 'cdk-example-app',
  projenrcTs: true,
  prettier: true,
  prettierOptions: {
    settings: {
      singleQuote: true,
    },
  },
  eslintOptions: {
    dirs: [],
    prettier: true,
  },
  packageManager: NodePackageManager.NPM,
  deps: [
    'express',
    '@cdklabs/cdk-validator-cfnguard',
    'hall-constructs',
    `@aws-cdk/aws-redshift-alpha@${alphaVersion}`,
    'cdk-monitoring-constructs',
    'node-fetch',
  ],
  lambdaAutoDiscover: false,
  devDeps: [
    '@swc/core',
    '@swc/helpers',
    'cdk-dia',
    'aws-sdk-client-mock',
    'supertest',
    '@types/supertest',
    'case',
    'aws-xray-sdk',
    '@aws-sdk/client-dynamodb',
    '@aws-sdk/util-dynamodb',
    '@types/aws-lambda',
    '@types/express',
    '@aws-lambda-powertools/commons',
    '@aws-lambda-powertools/logger',
    '@aws-lambda-powertools/metrics',
    '@aws-lambda-powertools/tracer',
  ],
  buildCommand: undefined,
  jestOptions: {
    jestConfig: {
      transform: {
        '^.+\\.ts$': new Transform('ts-jest', {
          isolatedModules: true,
          tsconfig: 'tsconfig.dev.json',
        }),
      },
    },
  },
  context: {
    '@aws-cdk/core:target-partitions': 'aws',
    '@aws-cdk/aws-signer:signingProfileNamePassedToCfn': true,
    '@aws-cdk/core:newStyleStackSynthesis': true,
    '@aws-cdk/core:stackRelativeExports': true,
    '@aws-cdk/aws-ecs-patterns:secGroupsDisablesImplicitOpenListener': true,
    '@aws-cdk/aws-rds:lowercaseDbIdentifier': true,
    '@aws-cdk/aws-apigateway:usagePlanKeyOrderInsensitiveId': true,
    '@aws-cdk/aws-lambda:recognizeVersionProps': true,
    '@aws-cdk/aws-lambda:recognizeLayerVersion': true,
    '@aws-cdk/aws-cloudfront:defaultSecurityPolicyTLSv1.2_2021': true,
    '@aws-cdk/core:checkSecretUsage': true,
    '@aws-cdk-containers/ecs-service-extensions:enableDefaultLogDriver': true,
    '@aws-cdk/aws-ec2:uniqueImdsv2TemplateName': true,
    '@aws-cdk/aws-ecs:arnFormatIncludesClusterName': true,
    '@aws-cdk/aws-iam:minimizePolicies': true,
    '@aws-cdk/core:validateSnapshotRemovalPolicy': true,
    '@aws-cdk/aws-codepipeline:crossAccountKeyAliasStackSafeResourceName': true,
    '@aws-cdk/aws-s3:createDefaultLoggingPolicy': true,
    '@aws-cdk/aws-sns-subscriptions:restrictSqsDescryption': true,
    '@aws-cdk/aws-apigateway:disableCloudWatchRole': true,
    '@aws-cdk/core:enablePartitionLiterals': true,
    '@aws-cdk/aws-events:eventsTargetQueueSameAccount': true,
    '@aws-cdk/aws-ecs:disableExplicitDeploymentControllerForCircuitBreaker':
      true,
    '@aws-cdk/aws-iam:importedRoleStackSafeDefaultPolicyName': true,
    '@aws-cdk/aws-s3:serverAccessLogsUseBucketPolicy': true,
    '@aws-cdk/aws-route53-patters:useCertificate': true,
    '@aws-cdk/customresources:installLatestAwsSdkDefault': false,
    '@aws-cdk/aws-rds:databaseProxyUniqueResourceName': true,
    '@aws-cdk/aws-codedeploy:removeAlarmsFromDeploymentGroup': true,
    '@aws-cdk/aws-apigateway:authorizerChangeDeploymentLogicalId': true,
    '@aws-cdk/aws-ec2:launchTemplateDefaultUserData': true,
    '@aws-cdk/aws-secretsmanager:useAttachedSecretResourcePolicyForSecretTargetAttachments':
      true,
    '@aws-cdk/aws-redshift:columnId': true,
    '@aws-cdk/aws-stepfunctions-tasks:enableEmrServicePolicyV2': true,
    '@aws-cdk/aws-ec2:restrictDefaultSecurityGroup': true,
    '@aws-cdk/aws-apigateway:requestValidatorUniqueId': true,
    '@aws-cdk/aws-kms:aliasNameRef': true,
    '@aws-cdk/aws-kms:applyImportedAliasPermissionsToPrincipal': true,
    '@aws-cdk/aws-autoscaling:generateLaunchTemplateInsteadOfLaunchConfig':
      true,
    '@aws-cdk/core:includePrefixInUniqueNameGeneration': true,
    '@aws-cdk/aws-efs:denyAnonymousAccess': true,
    '@aws-cdk/aws-opensearchservice:enableOpensearchMultiAzWithStandby': true,
    '@aws-cdk/aws-lambda-nodejs:useLatestRuntimeVersion': true,
    '@aws-cdk/aws-efs:mountTargetOrderInsensitiveLogicalId': true,
    '@aws-cdk/aws-rds:auroraClusterChangeScopeOfInstanceParameterGroupWithEachParameters':
      true,
    '@aws-cdk/aws-appsync:useArnForSourceApiAssociationIdentifier': true,
    '@aws-cdk/aws-rds:preventRenderingDeprecatedCredentials': true,
    '@aws-cdk/aws-codepipeline-actions:useNewDefaultBranchForCodeCommitSource':
      true,
    '@aws-cdk/aws-cloudwatch-actions:changeLambdaPermissionLogicalIdForLambdaAction':
      true,
    '@aws-cdk/aws-codepipeline:crossAccountKeysDefaultValueToFalse': true,
    '@aws-cdk/aws-codepipeline:defaultPipelineTypeToV2': true,
    '@aws-cdk/aws-kms:reduceCrossAccountRegionPolicyScope': true,
    '@aws-cdk/pipelines:reduceAssetRoleTrustScope': true,
    '@aws-cdk/aws-eks:nodegroupNameAttribute': true,
    '@aws-cdk/aws-ec2:ebsDefaultGp3Volume': true,
    '@aws-cdk/aws-ecs:removeDefaultDeploymentAlarm': true,
    '@aws-cdk/custom-resources:logApiResponseDataPropertyTrueDefault': false,
    '@aws-cdk/aws-s3:keepNotificationInImportedBucket': false,
    '@aws-cdk/aws-stepfunctions-tasks:useNewS3UriParametersForBedrockInvokeModelTask':
      true,
    '@aws-cdk/core:explicitStackTags': true,
    '@aws-cdk/aws-ecs:enableImdsBlockingDeprecatedFeature': false,
    '@aws-cdk/aws-ecs:disableEcsImdsBlocking': true,
    '@aws-cdk/aws-ecs:reduceEc2FargateCloudWatchPermissions': true,
    '@aws-cdk/aws-dynamodb:resourcePolicyPerReplica': true,
    '@aws-cdk/aws-ec2:ec2SumTImeoutEnabled': true,
    '@aws-cdk/aws-appsync:appSyncGraphQLAPIScopeLambdaPermission': true,
    '@aws-cdk/aws-rds:setCorrectValueForDatabaseInstanceReadReplicaInstanceResourceId':
      true,
    '@aws-cdk/core:cfnIncludeRejectComplexResourceUpdateCreatePolicyIntrinsics':
      true,
    '@aws-cdk/aws-lambda-nodejs:sdkV3ExcludeSmithyPackages': true,
    '@aws-cdk/aws-stepfunctions-tasks:fixRunEcsTaskPolicy': true,
    '@aws-cdk/aws-ec2:bastionHostUseAmazonLinux2023ByDefault': true,
    '@aws-cdk/core:aspectStabilization': true,
    '@aws-cdk/aws-route53-targets:userPoolDomainNameMethodWithoutCustomResource':
      true,
    '@aws-cdk/aws-elasticloadbalancingV2:albDualstackWithoutPublicIpv4SecurityGroupRulesDefault':
      true,
    '@aws-cdk/aws-iam:oidcRejectUnauthorizedConnections': true,
    '@aws-cdk/core:enableAdditionalMetadataCollection': true,
    '@aws-cdk/aws-lambda:createNewPoliciesWithAddToRolePolicy': false,
    '@aws-cdk/aws-s3:setUniqueReplicationRoleName': true,
    '@aws-cdk/pipelines:reduceStageRoleTrustScope': true,
    '@aws-cdk/aws-events:requireEventBusPolicySid': true,
    '@aws-cdk/core:aspectPrioritiesMutating': true,
    '@aws-cdk/aws-dynamodb:retainTableReplica': true,
    '@aws-cdk/cognito:logUserPoolClientSecretValue': false,
    '@aws-cdk/pipelines:reduceCrossAccountActionRoleTrustScope': true,
    '@aws-cdk/aws-stepfunctions:useDistributedMapResultWriterV2': true,
    '@aws-cdk/s3-notifications:addS3TrustKeyPolicyForSnsSubscriptions': true,
    '@aws-cdk/aws-ec2:requirePrivateSubnetsForEgressOnlyInternetGateway': true,
    '@aws-cdk/aws-ec2-alpha:useResourceIdForVpcV2Migration': false,
    '@aws-cdk/aws-s3:publicAccessBlockedByDefault': true,
    '@aws-cdk/aws-lambda:useCdkManagedLogGroup': true,
    '@aws-cdk/aws-elasticloadbalancingv2:networkLoadBalancerWithSecurityGroupByDefault':
      true,
    '@aws-cdk/aws-stepfunctions-tasks:httpInvokeDynamicJsonPathEndpoint': true,
    '@aws-cdk/aws-ecs-patterns:uniqueTargetGroupId': true,
  },

  // deps: [],                /* Runtime dependencies of this module. */
  // description: undefined,  /* The description is just a string that helps people understand the purpose of the package. */
  // devDeps: [],             /* Build dependencies for this module. */
  // packageName: undefined,  /* The "name" in package.json. */
});
const eslint = project.tryFindObjectFile('.eslintrc.json');
// I don't want to show linting errors for things that get auto fixed
eslint?.addOverride('extends', ['plugin:import/typescript']);

project.tryFindObjectFile('package.json')?.addDeletionOverride('jest.globals');
project.removeTask('deploy');
project.addTask('deploy', {
  steps: [
    {
      spawn: project.compileTask.name,
    },
    {
      exec: 'npx cdk deploy --profile sandbox --method=direct --require-approval=never',
      receiveArgs: true,
    },
  ],
});
// project.cdkConfig.json.addOverride('app', 'npx ts-node -P tsconfig.json --prefer-ts-exts src/main.ts');
// project.cdkConfig.json.addOverride('app', 'npx node -r ts-node/register --inspect-brk src/main.ts');
const buildCommand = 'yarn projen && yarn projen compile && yarn projen bundle';
project.tsconfig?.file.addOverride('ts-node', {
  swc: true,
});
project.tsconfigDev.file.addOverride('ts-node', {
  swc: true,
});
project.cdkTasks.synthSilent.reset();
project.cdkTasks.synthSilent.exec(`npx cdk synth -q --build "${buildCommand}"`);

const autoDiscoverOptions = {
  cdkDeps: project.cdkDeps,
  srcdir: project.srcdir,
  tsconfigPath: project.tsconfigDev.fileName,
};
new LambdaAutoDiscover(project, autoDiscoverOptions);
new EcsAutoDiscover(project, autoDiscoverOptions);

project.synth();
