const YamatoDaiwaStyleGuides = require("@yamato-daiwa/style_guides/ECMAScript");
const { setNodeJS_Scope, setBrowserJS_Scope } = require("@yamato-daiwa/style_guides/ESLintUtils");


module.exports = [

  {
    ignores: [
      "Distributable/"
    ]
  },

  ...YamatoDaiwaStyleGuides,

  setBrowserJS_Scope([

    /* ━━━ Cross-environment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    "Source/AJAX/FetchAPI_Service.ts",
    "Source/DataMocking/MockGatewayHelpler/MockGatewayHelper.ts",
    "Source/Logging/Logger.ts"

    /* ━━━ Browser JS Only ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    /* Not planned in main package. */

  ]),

  setNodeJS_Scope([

    /* ━━━ Cross-environment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    "Source/AJAX/FetchAPI_Service.ts",
    "Source/DataMocking/MockGatewayHelpler/MockGatewayHelper.ts",
    "Source/Logging/Logger.ts",
    "Tests/Manual/**/*.test.ts",

    /* ━━━ Node.js Only ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    "Documentation/**/*.example.ts"

  ]),

  {
    languageOptions: {
      parserOptions: {
        project: "tsconfig.eslint.json"
      }
    }
  },

  {
    files: [ "**/*.ts" ],
    rules: {

      /* No Node.js limitations desired for core package because it can be used for browser only. */
      "n/no-unsupported-features/node-builtins": "off"

    }
  },

  {
    files: [ "Tests/Manual/**/*.ts", "Documentation/**/*.ts" ],
    rules: {

      /* Need some feedback for non-production examples. */
      "no-console": "off"

    }
  }

];
