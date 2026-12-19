import {
  URI_QueryParametersConverter,
  Logger,
  type ReadonlyParsedJSON,
  splitString,
  toUpperCamelCase
} from "../../../../Source";
import Testing from "node:test";
import Assert from "node:assert";


Testing.

    suite(
      `${ URI_QueryParametersConverter.name } - Objects`,
      async (): Promise<void> => {

        function getConstantQueryParametersObject(): ReadonlyParsedJSON {
          return {
            foo: "ALPHA",
            bar: {
              hoge: "BRAVO",
              fuga: "CHARLIE"
            },
            baz: {
              qux: "DELTA",
              piyo: {
                spam: "ECHO",
                ham: "GOLF"
             }
            }
          };
        }

        await Promise.all(

          Object.values(URI_QueryParametersConverter.Options.Objects.Notations).

              map(
                async (notation: URI_QueryParametersConverter.Options.Objects.Notations): Promise<void> =>

                    Testing.test(
                      `${ toUpperCamelCase(notation) } Notation`,
                      (): void => {

                        URI_QueryParametersConverter.setDefaultOptions({
                          objects: { notation }
                        });

                        const queryString__withoutLeadingQuestionMark: string =
                            URI_QueryParametersConverter.serialize(getConstantQueryParametersObject());

                        const serializedQueryParametersPairs: ReadonlyArray<string> =
                            splitString(queryString__withoutLeadingQuestionMark, "&");

                        const deserializedQueryParameters: ReadonlyParsedJSON =
                            URI_QueryParametersConverter.deserialize(queryString__withoutLeadingQuestionMark);

                        Assert.strictEqual(serializedQueryParametersPairs.length, 6);

                        Assert.strictEqual(serializedQueryParametersPairs.includes("foo=ALPHA"), true);

                        Assert.strictEqual(
                          serializedQueryParametersPairs.
                              includes(
                                notation === URI_QueryParametersConverter.Options.Objects.Notations.brackets ?
                                    "bar[hoge]=BRAVO" :
                                    "bar.hoge=BRAVO"
                              ),
                          true
                        );

                        Assert.strictEqual(
                          serializedQueryParametersPairs.
                              includes(
                                notation === URI_QueryParametersConverter.Options.Objects.Notations.brackets ?
                                    "bar[fuga]=CHARLIE" :
                                    "bar.fuga=CHARLIE"
                              ),
                          true
                        );

                        Assert.strictEqual(
                          serializedQueryParametersPairs.
                              includes(
                                notation === URI_QueryParametersConverter.Options.Objects.Notations.brackets ?
                                    "baz[qux]=DELTA" :
                                    "baz.qux=DELTA"
                              ),
                          true
                        );

                        Assert.strictEqual(
                          serializedQueryParametersPairs.
                              includes(
                                notation === URI_QueryParametersConverter.Options.Objects.Notations.brackets ?
                                    "baz[piyo][spam]=ECHO" :
                                    "baz.piyo.spam=ECHO"
                              ),
                          true
                        );

                        Assert.strictEqual(
                          serializedQueryParametersPairs.
                              includes(
                                notation === URI_QueryParametersConverter.Options.Objects.Notations.brackets ?
                                    "baz[piyo][ham]=GOLF" :
                                    "baz.piyo.ham=GOLF"
                              ),
                          true
                        );

                        Assert.deepStrictEqual(deserializedQueryParameters, getConstantQueryParametersObject());

                      }
                    )

              )
        );

      }
    ).

    catch(Logger.logPromiseError);
