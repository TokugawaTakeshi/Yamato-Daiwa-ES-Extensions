import Testing from "node:test";
import Assert from "node:assert";
import { ImprovedPath } from "../../../Source";
import { Logger } from "@yamato-daiwa/es-extensions";


Testing.

    suite(
      `${ ImprovedPath.name }.${ ImprovedPath.explodeToSegments.name }`,
      async (): Promise<void> => {

        await Promise.all(

          Object.

              entries({
                "/home/user/dir/file.txt": [ "/", "home", "user", "dir", "file.txt" ],
                "/file.txt": [ "/", "file.txt" ],
                "file.txt": [ "file.txt" ],
                "C:\\path\\dir\\file.txt": [ "C:", "path", "dir", "file.txt" ],
                "C:\\file.txt": [ "C:", "file.txt" ]
              }).

              map(
                ([ joinedPathSegments, expectedExplodedPathSegments ]: [ string, ReadonlyArray<string> ]): Promise<void> =>

                      Testing.test(
                        joinedPathSegments,
                        (): void => {

                          Assert.deepStrictEqual(
                            ImprovedPath.explodeToSegments(joinedPathSegments),
                            expectedExplodedPathSegments
                          );

                        }
                      )

              )

        );

      }
    ).

    catch(Logger.logPromiseError);
