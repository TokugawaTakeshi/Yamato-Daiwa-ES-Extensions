# Yamato Daiwa ES Extensions [YDEE] - NodeJS

[![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/package/@yamato-daiwa/es-extensions)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/TokugawaTakeshi/Yamato-Daiwa-ES-Extensions/blob/master/CoreLibrary/Package)
[![MIT](https://img.shields.io/badge/MIT-green?style=for-the-badge)](https://github.com/TokugawaTakeshi/Yamato-Daiwa-ES-Extensions/blob/master/CoreLibrary/Package/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![IntelliJ IDEA plugin](https://img.shields.io/badge/IntelliJ_IDEA-000000.svg?style=for-the-badge&logo=intellij-idea&logoColor=white)](https://plugins.jetbrains.com/plugin/17638-yamato-daiwa-es-extensions)

[![NPM Version](https://img.shields.io/npm/v/@yamato-daiwa/es-extensions)](https://www.npmjs.com/package/@yamato-daiwa/es-extensions-nodejs)
![No any type](https://img.shields.io/badge/Type_safety-No_any-brightgreen.svg?style=flat)

[![GitHub Sponsors](https://img.shields.io/badge/sponsor-30363D?style=for-the-badge&logo=GitHub-Sponsors&logoColor=#white)](https://github.com/TokugawaTakeshi/Yamato-Daiwa-ES-Extensions?sponsor=1)
[![PAYPAL](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://www.paypal.com/paypalme/tokugawatakeshi)
[![LIBERAPAY](	https://img.shields.io/badge/Liberapay-F6C915?style=for-the-badge&logo=liberapay&logoColor=black)](https://liberapay.com/TokugawaT-YD)

Additional to [@yamato-daiwa/es-extensions](https://www.npmjs.com/package/@yamato-daiwa/es-extensions) functionality 
for Node.js environment. 

Helper functions and classes aimed to reduce the routine code.
Build-in TypeScript type safety without `any` type.
Oriented to TypeScript users investing the time to quality including type-safety.


## Installation

The minor versions of **@yamato-daiwa/es-extensions-nodejs** and **@yamato-daiwa/es-extensions** must match.

```
npm i @yamato-daiwa/es-extensions-nodejs @yamato-daiwa/es-extensions -E
```


## Support

|Versions Range | Status |
|---|---|
| ~1.10.0 | Alpha/Beta |
| ~1.9.0  | Supported  |
| &gt; = 1.6.0 <= 1.8  | Premum support on request only |
| < 1.6  | End of Life |


### Node.js Versions Compatibility

The policy is simple: the supported versions of YDEE supports the 
  [supported versions of Node.js](https://nodejs.org/en/about/previous-releases).

For instance, the 1.9.x versions realized in Jul 2026 supports minimal version **22** of Node.js.
For the Jul 2026, the version **20** of Node.js reached the end of life and version **22** will be supported until
  Apr 2027.


## Functionality Reference
### Table of Contents

[//]: # (⚠️ During the markdown processing, npm official site replaces custom anchors like `<a href="#Arrays">Arrays</a>` with)
[//]: # (  `<h3 id="user-content-AJAX" class="heading-element">AJAX</h3>` what negates the manual anchors management with HTML )
[//]: # (  syntax. Forces to use normal markdown headings and links with automatic IDs.)

+ [`ConsoleApplicationLogger` Class](#consoleapplicationlogger-class) ([📖 Main Article](https://ee.yamato-daiwa.com/NodeJS/ConsoleCommandsParser/ConsoleCommandsParser.english.html))
+ [`ConsoleCommandsParser` Class](#consolecommandsparser-class) ([📖 Main Article](https://github.com/TokugawaTakeshi/Yamato-Daiwa-ES-Extensions/blob/master/NodeJS/Package/Documentation/Logging/ConsoleApplicationLogger/ConsoleApplicationLogger.md))
+ [`DotEnvFilesGenerator` Class](#dot)
+ [Errors](#errors)
+ [`ImprovedFileSystem` Class](#improvedfilesystem-class)
+ [`ImprovedGlob` Class](#improvedglob-class)
+ [`ImprovedPath` Class](#improvedpath-class)
+ [`NodeJS_Timer` Class](#nodejs_timer-class)
+ [`ObjectDataFilesProcessor` Class](#objectdatafilesprocessor-class)


### `ConsoleApplicationLogger` Class

The implementation of `ILogger` interface for
  [`Logger` facade](https://github.com/TokugawaTakeshi/Yamato-Daiwa-ES-Extensions/blob/master/CoreLibrary/Package/Documentation/Logging/Logger/Logger.md)
  facade and Node.js environment.

([📖 Main Article](https://github.com/TokugawaTakeshi/Yamato-Daiwa-ES-Extensions/blob/master/NodeJS/Package/Documentation/Logging/ConsoleApplicationLogger/ConsoleApplicationLogger.md))


### `ConsoleCommandsParser` Class

The type-safe way of parsing and validating of CLI commands.

[📖 Main Article](https://ee.yamato-daiwa.com/NodeJS/ConsoleCommandsParser/ConsoleCommandsParser.english.html)


### `DotEnvFilesGenerator` Class

Generates the dotenv file based on passed data. 


### Errors
#### FileNotFoundError

Intended to be thrown when the file which expected to exist was not found.


#### InvalidConsoleCommandError

Intended to be thrown when the inputted console commands does not match with the manual.


#### PathRefersToDirectoryNotFileError

Intended to be thrown when the received path referees to directory while expected to be referred to file.


#### isErrnoException

```
isErrnoException(error: unknown) => error is ErrnoException
```

Checks is passed value is the instance of `Error`, and additionally have `errno`, `code` and other properties of `ErrnoException`.
Since `ErrnoException` is the interface, it can not be confirmed by `instanceof`. 


### `ImprovedFileSystem` Class

Does some this which native [fs](https://nodejs.org/api/fs.html) can not directly, for example:

+ Remove the directory with files (`removeDirectoryWithFiles` method)
+ Remove the files from directory but not directory itself (`removeFilesFromDirectory` method)
+ Write file to directory even this directory does not exist (`writeFileToPossiblyNotExistingDirectory` method)

Including synchronous and asynchronous promised API.


### `ImprovedGlob` Class

The high-level class for working with Globs.
Combining the functionality of [glob](https://www.npmjs.com/package/glob) and [minimatch](https://www.npmjs.com/package/minimatch),
  and provides some additional functionality.

### `ImprovedPath` Class

Does some things which native [path](https://nodejs.org/api/path.html) can not directory.
Especially, can work always with forward slashes separator independently to OS.


### `NodeJS_Timer` Class

The Node.js implementation of `Timer` abstract class from the main package.


### `ObjectDataFilesProcessor` Class

Reads the data from the file containing object type data (currently JSON, YAML and DOTENV formats supported), when
  validating it by [RawObjectDataProcessor](https://ee.yamato-daiwa.com/CoreLibrary/Functionality/RawObjectDataProcessor/RawObjectDataProcessor.english.html).
