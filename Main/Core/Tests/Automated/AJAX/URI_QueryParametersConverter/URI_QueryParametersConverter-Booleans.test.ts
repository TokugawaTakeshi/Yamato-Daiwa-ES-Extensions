import { URI_QueryParametersConverter, Logger, type ReadonlyParsedJSON, splitString } from "../../../../Source";
import Testing from "node:test";
import Assert from "node:assert";


Testing.

    suite(
      `${ URI_QueryParametersConverter.name } - Booleans`,
      async (): Promise<void> => {

        await Promise.all([

          Testing.test(
            "Everything has been recognized as strings by default",
            (): void => {

              function getConstantQueryParametersObject(): ReadonlyParsedJSON {
                return {
                  foo: "true",
                  bar: "false",
                  baz: ""
                };
              }

              const queryString__withoutLeadingQuestionMark: string =
                  URI_QueryParametersConverter.serialize(getConstantQueryParametersObject());

              const serializedQueryParametersPairs: ReadonlyArray<string> =
                  splitString(queryString__withoutLeadingQuestionMark, "&");

              const deserializedQueryParameters: ReadonlyParsedJSON =
                  URI_QueryParametersConverter.deserialize(queryString__withoutLeadingQuestionMark);

              Assert.strictEqual(serializedQueryParametersPairs.length, 3);
              Assert.strictEqual(serializedQueryParametersPairs.includes("foo=true"), true);
              Assert.strictEqual(serializedQueryParametersPairs.includes("bar=false"), true);
              Assert.strictEqual(serializedQueryParametersPairs.includes("baz"), true);

              Assert.deepStrictEqual(deserializedQueryParameters, getConstantQueryParametersObject());

            }
          ),

          Testing.test(
            "Stringified true and false has been recognized as booleans with dedicated options",
            (): void => {

              function getConstantQueryParametersObject(): ReadonlyParsedJSON {
                return {
                  foo: true,
                  bar: false,
                  baz: ""
                };
              }

              URI_QueryParametersConverter.setDefaultOptions({
                booleans: {
                  mustConsiderStringifiedTrueAsBooleanTrue: true,
                  mustConsiderStringifiedFalseAsBooleanFalse: true
                }
              });

              const queryString__withoutLeadingQuestionMark: string =
                  URI_QueryParametersConverter.serialize(getConstantQueryParametersObject());

              const serializedQueryParametersPairs: ReadonlyArray<string> =
                  splitString(queryString__withoutLeadingQuestionMark, "&");

              const deserializedQueryParameters: ReadonlyParsedJSON =
                  URI_QueryParametersConverter.deserialize(queryString__withoutLeadingQuestionMark);

              Assert.strictEqual(serializedQueryParametersPairs.length, 3);
              Assert.strictEqual(serializedQueryParametersPairs.includes("foo=true"), true);
              Assert.strictEqual(serializedQueryParametersPairs.includes("bar=false"), true);
              Assert.strictEqual(serializedQueryParametersPairs.includes("baz"), true);

              Assert.deepStrictEqual(deserializedQueryParameters, getConstantQueryParametersObject());

            }
          )

        ]);

      }
    ).

    catch(Logger.logPromiseError);
