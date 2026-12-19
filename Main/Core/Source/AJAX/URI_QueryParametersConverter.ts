import isBoolean from "../TypeGuards/isBoolean";
import isString from "../TypeGuards/Strings/isString";
import isUndefined from "../TypeGuards/EmptyTypes/isUndefined";
import isArbitraryObject from "../TypeGuards/Objects/isArbitraryObject";
import splitString from "../Strings/splitString";
import setObjectProperties from "../Objects/setObjectProperties";
import type { DeepPartial } from "../Types/PartialObjects/DeepPartial";
import type { ParsedJSON, ParsedJSON_NestedProperty, ReadonlyParsedJSON } from "../Types/ParsedJSON";
import type { ArbitraryObject } from "../Types/ArbitraryObject";


export abstract class URI_QueryParametersConverter {

  static #options: URI_QueryParametersConverter.CompleteOptions | null = null;

  private static get options(): URI_QueryParametersConverter.CompleteOptions {
    return URI_QueryParametersConverter.#options ??
        (
          URI_QueryParametersConverter.#options =
              {
                numbers: {
                  mustTryParseNumberForEachValue: true
                },
                booleans: {
                  mustConsiderOmittedValueAsBooleanTrueValue: false,
                  mustConsiderStringifiedTrueAsBooleanTrue: false,
                  mustConsiderStringifiedFalseAsBooleanFalse: false
                },
                objects: {
                  notation: URI_QueryParametersConverter.Options.Objects.Notations.brackets
                }
              }
      );
  }


  public static setDefaultOptions(options: URI_QueryParametersConverter.SelectiveOptions): void {
    URI_QueryParametersConverter.#options =
        {
          numbers: { ...URI_QueryParametersConverter.options.numbers, ...options.numbers },
          booleans: { ...URI_QueryParametersConverter.options.booleans, ...options.booleans },
          objects: { ...URI_QueryParametersConverter.options.objects, ...options.objects }
        };
  }


  public static serialize(URI_QueryParameters: ReadonlyParsedJSON): string {

    const stringifiedKeysAndValueParis: Array<string> = [];
    const currentlyIteratedPropertyQualifiedInitialNameSegments: Array<string> = [];

    URI_QueryParametersConverter.serializeDepthLevel(
      URI_QueryParameters,
      stringifiedKeysAndValueParis,
      currentlyIteratedPropertyQualifiedInitialNameSegments
    );

    return stringifiedKeysAndValueParis.join("&");

  }

  public static deserialize(queryParameters: string): ReadonlyParsedJSON {

    const deserializedQueryParameters: ParsedJSON = {};

    for (const stringifiedPair of splitString(queryParameters, "&")) {

      const [ key, value ]: ReadonlyArray<string> = splitString(stringifiedPair, "=");

      if (
        key.includes(".") &&
            URI_QueryParametersConverter.options.objects.notation ===
                URI_QueryParametersConverter.Options.Objects.Notations.dot
      ) {

        setObjectProperties(
          deserializedQueryParameters,
          {
            [key]:
                {
                  value: URI_QueryParametersConverter.parseValue(value),
                  mustCreateParentsObjectsIfNotPresent: true
                }
          }
        );

        continue;

      }


      if (
        key.includes("[") &&
        key.includes("]") &&
        URI_QueryParametersConverter.options.objects.notation ===
            URI_QueryParametersConverter.Options.Objects.Notations.brackets
      ) {

        const queryParameterDotSeparatedFullyQualifiedPropertyName: string =
            key.
                replaceAll("][", ".").
                replace("[", ".").
                replace("]", "");

        setObjectProperties(
          deserializedQueryParameters,
          {
            [queryParameterDotSeparatedFullyQualifiedPropertyName]:
                {
                  value: URI_QueryParametersConverter.parseValue(value),
                  mustCreateParentsObjectsIfNotPresent: true
                }
          }
        );

        continue;

      }


      deserializedQueryParameters[key] = URI_QueryParametersConverter.parseValue(value);

    }

    return deserializedQueryParameters;

  }

  private static serializeDepthLevel(
    object__possiblyNested: ReadonlyParsedJSON | ArbitraryObject,
    stringifiedKeysAndValueParis: Array<string>,
    currentlyIteratedPropertyQualifiedInitialNameSegments: Array<string>
  ): void {

    const targetIndex: number =
        currentlyIteratedPropertyQualifiedInitialNameSegments.push("") - 1;

    for (const [ key, value ] of Object.entries(object__possiblyNested)) {

      currentlyIteratedPropertyQualifiedInitialNameSegments[targetIndex] = key;

      let queryParameterFullyQualifiedPropertyName: string;

      switch (URI_QueryParametersConverter.options.objects.notation) {

        case URI_QueryParametersConverter.Options.Objects.Notations.brackets: {

          queryParameterFullyQualifiedPropertyName =
              currentlyIteratedPropertyQualifiedInitialNameSegments.length > 1 ?
                  currentlyIteratedPropertyQualifiedInitialNameSegments[0] +
                      `[${ currentlyIteratedPropertyQualifiedInitialNameSegments.slice(1).join("][") }]` :
                  currentlyIteratedPropertyQualifiedInitialNameSegments[0];

          break;

        }

        case URI_QueryParametersConverter.Options.Objects.Notations.dot: {

          queryParameterFullyQualifiedPropertyName =
              currentlyIteratedPropertyQualifiedInitialNameSegments.join(".");

        }

      }

      if (isString(value)) {

        if (value === "") {
          stringifiedKeysAndValueParis.push(queryParameterFullyQualifiedPropertyName);
          continue;
        }


        stringifiedKeysAndValueParis.push(`${ queryParameterFullyQualifiedPropertyName }=${ value }`);
        continue;

      }


      if (isBoolean(value)) {
        stringifiedKeysAndValueParis.push(`${ queryParameterFullyQualifiedPropertyName }=${ value }`);
        continue;
      }


      if (isArbitraryObject(value)) {

        URI_QueryParametersConverter.
            serializeDepthLevel(
              value,
              stringifiedKeysAndValueParis,
              currentlyIteratedPropertyQualifiedInitialNameSegments
            );

      }

    }

    currentlyIteratedPropertyQualifiedInitialNameSegments.pop();

  }

  private static parseValue(value: string): ParsedJSON_NestedProperty {

    /* [ Theory ]
       * ● Undefined value is possible when there is no "=" thus the value.
       * ● Empty string is possible when there is "=" character but no value. */
      if (isUndefined(value) || value.length === 0) {
        return this.options.booleans.mustConsiderOmittedValueAsBooleanTrueValue ? true : "";
      }


      if (value === "true") {
        return this.options.booleans.mustConsiderStringifiedTrueAsBooleanTrue ? true : "true";
      }


      if (value === "false") {
        return this.options.booleans.mustConsiderStringifiedFalseAsBooleanFalse ? false : "false";
      }


      return value;

  }

}


export namespace URI_QueryParametersConverter {

  export type CompleteOptions =
      Readonly<{
        numbers: Options.Numbers;
        booleans: Options.Booleans;
        objects: Options.Objects;
      }>;

  export type SelectiveOptions = DeepPartial<CompleteOptions>;

  export namespace Options {

    export type Numbers =
        Readonly<{
          mustTryParseNumberForEachValue: boolean;
        }>;

    export type Booleans =
        Readonly<{
          mustConsiderOmittedValueAsBooleanTrueValue: boolean;
          mustConsiderStringifiedTrueAsBooleanTrue: boolean;
          mustConsiderStringifiedFalseAsBooleanFalse: boolean;
        }>;

    export type Objects =
        Readonly<{
          notation: Objects.Notations;
        }>;

    export namespace Objects {
      export enum Notations {
        brackets = "BRACKETS",
        dot = "DOT"
      }
    }

  }

}


export default URI_QueryParametersConverter;
