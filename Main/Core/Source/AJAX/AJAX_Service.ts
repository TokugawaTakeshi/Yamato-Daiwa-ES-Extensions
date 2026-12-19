import type { PossiblyReadonlyParsedJSON, ReadonlyParsedJSON, ReadonlyParsedJSON_Object } from "../Types/ParsedJSON";
import { HTTP_Methods } from "fundamental-constants";

import RawObjectDataProcessor from "../RawObjectDataProcessor/RawObjectDataProcessor";

import Logger from "../Logging/Logger";
import InvalidParameterValueError from "../Errors/InvalidParameterValue/InvalidParameterValueError";
import DataSubmittingFailedError from "../Errors/DataSubmittingFailed/DataSubmittingFailedError";
import DataRetrievingFailedError from "../Errors/DataRetrievingFailed/DataRetrievingFailedError";
import InvalidExternalDataError from "../Errors/InvalidExternalData/InvalidExternalDataError";
import InvalidConfigError from "../Errors/InvalidConfig/InvalidConfigError";

import removeSpecificCharacterFromCertainPosition from "../Strings/removeSpecificCharacterFromCertainPosition";
import insertSubstring from "../Strings/insertSubstring";
import type { URI_QueryParametersSerializer } from "./URI_QueryParametersSerializer";
import URI_QueryParametersConverter from "./URI_QueryParametersConverter";

import isNonEmptyString from "../TypeGuards/Strings/isNonEmptyString";
import isNull from "../TypeGuards/EmptyTypes/isNull";
import isUndefined from "../TypeGuards/EmptyTypes/isUndefined";
import isNotUndefined from "../TypeGuards/EmptyTypes/isNotUndefined";


export abstract class AJAX_Service {

  /* ━━━ Static Fields ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  /* ┅┅┅ Public ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  public static implementation: AJAX_Service | null = null;


  /* ┅┅┅ Protected ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  protected static API_SERVER_URI_CONSTANT_PART__WITHOUT_TRAILING_SLASH: string | null = null;
  protected static URI_QueryParametersSerializer: URI_QueryParametersSerializer = URI_QueryParametersConverter.serialize;


  /* ━━━ Static Setter ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static set API_SERVER_URI_CONSTANT_PART(value: string) {
    AJAX_Service.API_SERVER_URI_CONSTANT_PART__WITHOUT_TRAILING_SLASH =
        removeSpecificCharacterFromCertainPosition({
          targetString: value,
          targetCharacter: "/",
          fromLastPosition: true
        });
  }


  /* ━━━ Public Static Methods ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static setup(
    {
      implementation,
      API_ServerURI_ConstantPart,
      URI_QueryParametersSerializer
    }:
        Readonly<{
          implementation?: AJAX_Service;
          API_ServerURI_ConstantPart?: string;
          URI_QueryParametersSerializer?: URI_QueryParametersSerializer;
        }>
  ): void {

    if (isNotUndefined(implementation)) {
      AJAX_Service.implementation = implementation;
    }

    if (isNotUndefined(API_ServerURI_ConstantPart)) {
      AJAX_Service.API_SERVER_URI_CONSTANT_PART = API_ServerURI_ConstantPart;
    }

    if (isNotUndefined(URI_QueryParametersSerializer)) {
      AJAX_Service.URI_QueryParametersSerializer = URI_QueryParametersSerializer;
    }

  }


  /* ┅┅┅ Facade Methods ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  /* ╍╍╍ JSON Data ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
  /* ─── Retrieving ───────────────────────────────────────────────────────────────────────────────────────────────── */
  public static async retrieveData<RawValidResponseData extends PossiblyReadonlyParsedJSON>(
    compoundParameter: AJAX_Service.ObjectDataRetrieving.CompoundParameter
  ): Promise<AJAX_Service.ObjectDataResponse<RawValidResponseData>> {
    return AJAX_Service.getExpectedToBeInitializedImplementation().retrieveData(compoundParameter);
  }


  /* ─── Submitting ───────────────────────────────────────────────────────────────────────────────────────────────── */
  public static async submitData<RawValidResponseData extends PossiblyReadonlyParsedJSON>(
    compoundParameter: AJAX_Service.ObjectDataSubmitting.WithExpectedResponseData.CompoundParameter
  ): Promise<AJAX_Service.ObjectDataResponse<RawValidResponseData>>;

  public static async submitData(
    compoundParameter: AJAX_Service.ObjectDataSubmitting.WithoutExpectedResponseData.CompoundParameter
  ): Promise<AJAX_Service.ObjectDataResponse>;

  public static async submitData<RawValidResponseData extends PossiblyReadonlyParsedJSON>(
    compoundParameter: AJAX_Service.ObjectDataSubmitting.WithExpectedResponseData.CompoundParameter
  ): Promise<AJAX_Service.ObjectDataResponse<RawValidResponseData>> {
    return AJAX_Service.getExpectedToBeInitializedImplementation().submitData(compoundParameter);
  }


  /* ╍╍╍ Text Data ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
  public static async retrieveText(
    compoundParameter: AJAX_Service.TextDataRetrieving.CompoundParameter
  ): Promise<AJAX_Service.TextDataResponse> {
    return AJAX_Service.getExpectedToBeInitializedImplementation().retrieveText(compoundParameter);
  }


  /* ━━━ Protected Abstract Methods ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  protected abstract retrieveResponseWithRawObjectData(
    compoundParameter: AJAX_Service.RawObjectDataRetrieving.CompoundParameter
  ): Promise<AJAX_Service.RawObjectDataResponse>;

  protected abstract submitAndGetRawResponseDataIfAvailable(
    compoundParameter: AJAX_Service.GeneralizedObjectDataSubmitting.CompoundParameter
  ): Promise<AJAX_Service.RawObjectDataResponse>;

  protected abstract retrieveResponseWithTextData(
    compoundParameter: AJAX_Service.TextDataRetrieving.NormalizedCompoundParameter
  ): Promise<AJAX_Service.TextDataResponse>;


  /* ━━━ Public Instance Methods ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  /* ┅┅┅ Data Retrieving ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  /** @throws InvalidConfigError */
  /** @throws DataRetrievingFailedError */
  /** @throws HTTP_ResponseBodyParsingFailureError */
  /** @throws InvalidExternalDataError */
  protected async retrieveData<RawValidResponseData extends PossiblyReadonlyParsedJSON>(
    compoundParameter: AJAX_Service.ObjectDataRetrieving.CompoundParameter
  ): Promise<AJAX_Service.ObjectDataResponse<RawValidResponseData>> {

    let rawObjectDataResponse: AJAX_Service.RawObjectDataResponse;

    try {

      rawObjectDataResponse =

          await this.retrieveResponseWithRawObjectData({
            URI: this.normalizeURI(compoundParameter),
            HTTP_Method: compoundParameter.HTTP_Method ?? HTTP_Methods.get,
            HTTP_Headers: compoundParameter.HTTP_Headers ?? {},
            mustIncludeCookiesAndAuthenticationHeadersToRequest:
                compoundParameter.mustIncludeCookiesAndAuthenticationHeadersToRequest === true
          });

    } catch (error: unknown) {

      Logger.throwErrorWithFormattedMessage({
        errorInstance: new DataRetrievingFailedError({ customMessage: "The retrieving data by AJAX has failed." }),
        title: DataRetrievingFailedError.localization.defaultTitle,
        occurrenceLocation: "AJAX_Service.retrieveData(compoundParameter)",
        innerError: error
      });

    }


    return AJAX_Service.normalizeRawObjectDataResponse(
      rawObjectDataResponse, compoundParameter.validResponseDataSpecification
    );

  }


  /* ┅┅┅ Data Submitting ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  protected async submitData<RawValidResponseData extends PossiblyReadonlyParsedJSON>(
    compoundParameter: AJAX_Service.ObjectDataSubmitting.WithExpectedResponseData.CompoundParameter
  ): Promise<AJAX_Service.ObjectDataResponse<RawValidResponseData>>;

  protected async submitData(
    compoundParameter: AJAX_Service.ObjectDataSubmitting.WithoutExpectedResponseData.CompoundParameter
  ): Promise<AJAX_Service.ObjectDataResponse>;

  /** @throws InvalidConfigError */
  /** @throws DataSubmittingFailedError */
  /** @throws HTTP_ResponseBodyParsingFailureError */
  /** @throws InvalidExternalDataError */
  protected async submitData<RawValidResponseData extends PossiblyReadonlyParsedJSON>(
    compoundParameter: AJAX_Service.ObjectDataSubmitting.WithExpectedResponseData.CompoundParameter
  ): Promise<AJAX_Service.ObjectDataResponse<RawValidResponseData>> {

    let rawObjectDataResponse: AJAX_Service.RawObjectDataResponse;

    try {

      rawObjectDataResponse =

          await this.submitAndGetRawResponseDataIfAvailable({
            URI: this.normalizeURI(compoundParameter),
            HTTP_Method: compoundParameter.HTTP_Method ?? HTTP_Methods.get,
            HTTP_Headers: compoundParameter.HTTP_Headers ?? {},
            requestData: compoundParameter.requestData,
            mustExpectResponseData: isNotUndefined(compoundParameter.validResponseDataSpecification),
            mustIncludeCookiesAndAuthenticationHeadersToRequest:
                compoundParameter.mustIncludeCookiesAndAuthenticationHeadersToRequest === true
          });

    } catch (error: unknown) {

      Logger.throwErrorWithFormattedMessage({
        errorInstance: new DataSubmittingFailedError({ customMessage: "The submitting of the data by AJAX has failed." }),
        title: DataSubmittingFailedError.localization.defaultTitle,
        occurrenceLocation: "AJAX_Service.submitData(compoundParameter)",
        innerError: error
      });

    }


    if (isUndefined(compoundParameter.validResponseDataSpecification)) {

      return {

        ...rawObjectDataResponse.isSuccessful ?
            {
              isSuccessful: true,
              /* eslint-disable-next-line @typescript-eslint/consistent-type-assertions --
               * TypeScript could not detect that when `compoundParameter.validResponseDataSpecification` is undefined,
               *   the `RawValidResponseData` is `PossiblyReadonlyParsedJSON` without additional constraints. */
              data: rawObjectDataResponse.data as RawValidResponseData
            } :
            {
              isSuccessful: false,
              ..."errorObjectPayload" in rawObjectDataResponse ?
                  { errorObjectPayload: rawObjectDataResponse.errorObjectPayload } :
                  { errorTextPayload: rawObjectDataResponse.errorTextPayload }
            },

        HTTP_Headers: rawObjectDataResponse.HTTP_Headers,

        HTTP_Status: rawObjectDataResponse.HTTP_Status

      };

    }


    return AJAX_Service.normalizeRawObjectDataResponse(
      rawObjectDataResponse, compoundParameter.validResponseDataSpecification
    );

  }


  /* ┅┅┅ Text or HTML Retrieving ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  protected async retrieveText(
    compoundParameter: AJAX_Service.TextDataRetrieving.CompoundParameter
  ): Promise<AJAX_Service.TextDataResponse> {
    return this.retrieveResponseWithTextData({
      URI: this.normalizeURI(compoundParameter),
      HTTP_Method: compoundParameter.HTTP_Method ?? HTTP_Methods.get,
      HTTP_Headers: compoundParameter.HTTP_Headers ?? {},
      ...isNotUndefined(compoundParameter.requestData) ? { requestData: compoundParameter.requestData } : null,
      mustIncludeCookiesAndAuthenticationHeadersToRequest:
          compoundParameter.mustIncludeCookiesAndAuthenticationHeadersToRequest === true
    });
  }


  /* ┅┅┅ Routines ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  /** @throws InvalidConfigError */
  protected normalizeURI(
    compoundParameter: AJAX_Service.URI_PathRawDefinition & AJAX_Service.URI_QueryParametersDefinition
  ): string {

    const targetURI_PartUntilPath: string = this.normalizeURI_UntilPath(compoundParameter);

    const URI_QueryParameters: Readonly<ReadonlyParsedJSON_Object> = compoundParameter.URI_QueryParameters ?? {};
    let serializedQueryParameters: string | undefined;

    if (Object.entries(URI_QueryParameters).length > 0) {
      serializedQueryParameters =
          compoundParameter.URI_QueryParametersSerializer?.(URI_QueryParameters) ??
          AJAX_Service.URI_QueryParametersSerializer(URI_QueryParameters);
    }

    return targetURI_PartUntilPath +
        insertSubstring(
          serializedQueryParameters,
          { modifier: (nonEmptySerializedQueryParameters: string): string => `?${ nonEmptySerializedQueryParameters }` }
        );

  }

  /** @throws InvalidConfigError */
  /* eslint-disable-next-line @typescript-eslint/class-methods-use-this --
  * This method does not need `this` but is good to be here from the viewpoint of a logic sequence. */
  protected normalizeURI_UntilPath(URI_PathRawDefinition: AJAX_Service.URI_PathRawDefinition): string {

    if (isNonEmptyString(URI_PathRawDefinition.alternatingURI_PathPart)) {

      if (isNull(AJAX_Service.API_SERVER_URI_CONSTANT_PART__WITHOUT_TRAILING_SLASH)) {
        Logger.throwErrorWithFormattedMessage({
          errorInstance: new InvalidConfigError({
            customMessage:
                "The \"alternatingURI_PathPart\" has been specified while the static field " +
                  "\"API_SERVER_URI_CONSTANT_PART__WITHOUT_TRAILING_SLASH\" has not been set."
          }),
          title: InvalidConfigError.localization.defaultTitle,
          occurrenceLocation: "AJAX_Service.normalizeURI_UntilPath(URI_PathRawDefinition)"
        });
      }


      return encodeURI(
        `${ AJAX_Service.API_SERVER_URI_CONSTANT_PART__WITHOUT_TRAILING_SLASH }/` +
        removeSpecificCharacterFromCertainPosition({
          targetString: URI_PathRawDefinition.alternatingURI_PathPart,
          targetCharacter: "/",
          fromFirstPosition: true
        })
      );

    }


    if (isNonEmptyString(URI_PathRawDefinition.specificURI_UntilPath)) {
      return encodeURI(URI_PathRawDefinition.specificURI_UntilPath);
    }


    Logger.throwErrorWithFormattedMessage({
      errorInstance:
          new InvalidParameterValueError({
            customMessage:
                "Either \"alternatingURI_PathPart\" or \"specificURI_UntilPath\" must be specified with non-empty " +
                  "strings while neither has been."
          }),
      title: InvalidParameterValueError.localization.defaultTitle,
      occurrenceLocation: "AJAX_Service.normalizeURI_UntilPath(URI_PathRawDefinition)"
    });

  }

  protected static normalizeRawObjectDataResponse<RawValidResponseData extends PossiblyReadonlyParsedJSON>(
    rawObjectDataResponse: AJAX_Service.RawObjectDataResponse,
    validResponseDataSpecification: Readonly<RawObjectDataProcessor.ObjectDataSpecification>
  ): AJAX_Service.ObjectDataResponse<RawValidResponseData> {

    if (rawObjectDataResponse.isSuccessful) {

      const responseRawDataProcessingResult: RawObjectDataProcessor.ProcessingResult<RawValidResponseData> =
          RawObjectDataProcessor.process(rawObjectDataResponse.data, validResponseDataSpecification);

      if (responseRawDataProcessingResult.isRawDataInvalid) {
        Logger.throwErrorWithFormattedMessage({
          errorInstance: new InvalidExternalDataError({
            mentionToExpectedData: "HTTP_ResponseData",
            messageSpecificPart: RawObjectDataProcessor.formatValidationErrorsList(
                responseRawDataProcessingResult.validationErrorsMessages
            )
          }),
          title: InvalidExternalDataError.localization.defaultTitle,
          occurrenceLocation:
              "AJAX_Service.normalizeRawObjectDataResponse(rawObjectDataResponse, validResponseDataSpecification)"
        });
      }


      return {
        isSuccessful: true,
        data: responseRawDataProcessingResult.processedData,
        HTTP_Headers: rawObjectDataResponse.HTTP_Headers,
        HTTP_Status: rawObjectDataResponse.HTTP_Status
      };

    }


    return {
      isSuccessful: false,
      ..."errorObjectPayload" in rawObjectDataResponse ?
          { errorObjectPayload: rawObjectDataResponse.errorObjectPayload } :
          { errorTextPayload: rawObjectDataResponse.errorTextPayload },
      HTTP_Headers: rawObjectDataResponse.HTTP_Headers,
      HTTP_Status: rawObjectDataResponse.HTTP_Status
    };

  }

  protected static getExpectedToBeInitializedImplementation(): AJAX_Service {
    return AJAX_Service.implementation ??
        ((): never => {
          Logger.throwErrorWithFormattedMessage({
            errorType: "ImplementationHasNotBeenSetError",
            title: "Implementation has not been set",
            description:
                "To use the static methods of \"AJAX_Service\" class and its inheritors, it is required to set " +
                  "the \"implementation\" public static field first or use \"setup\" static method.",
            occurrenceLocation: "AJAX_Service.getExpectedToBeInitializedImplementation()"
          });
        })();
  }

}


export namespace AJAX_Service {

  /* ━━━ Common ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export type URI_PathRawDefinition = Readonly<
    {
      alternatingURI_PathPart: string;
      specificURI_UntilPath?: undefined;
    } |
    {
      specificURI_UntilPath: string;
      alternatingURI_PathPart?: undefined;
    }
  >;

  export type URI_QueryParametersDefinition = Readonly<{
    URI_QueryParameters?: Readonly<ReadonlyParsedJSON_Object>;
    URI_QueryParametersSerializer?: URI_QueryParametersSerializer;
  }>;

  export type HTTP_Headers = Readonly<{ [headerName: string]: string; }>;


  /* ━━━ Object Data ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export type RawObjectDataResponse = Readonly<(
    (
      {
        isSuccessful: true;
        data: PossiblyReadonlyParsedJSON;
      } |
      (
        { isSuccessful: false; } &
        (
          { errorObjectPayload: PossiblyReadonlyParsedJSON; } |
          { errorTextPayload: string; }
        )
      )
    ) &
    {
      HTTP_Status: number;
      HTTP_Headers: HTTP_Headers;
    }
  )>;

  export type ObjectDataResponse<ResponseData extends PossiblyReadonlyParsedJSON = PossiblyReadonlyParsedJSON> =
      Readonly<(
        (
          {
            isSuccessful: true;
            data: ResponseData;
          } |
          (
            { isSuccessful: false; } &
            (
              { errorObjectPayload: PossiblyReadonlyParsedJSON; } |
              { errorTextPayload: string; }
            )
          )
        ) &
        {
          HTTP_Status: number;
          HTTP_Headers: HTTP_Headers;
        }
      )>;

  export namespace ObjectDataRetrieving {

    export type CompoundParameter =
        URI_PathRawDefinition &
        URI_QueryParametersDefinition &
        Readonly<{
          HTTP_Method?: HTTP_Methods;
          HTTP_Headers?: HTTP_Headers;
          validResponseDataSpecification: Readonly<RawObjectDataProcessor.ObjectDataSpecification>;
          mustIncludeCookiesAndAuthenticationHeadersToRequest?: boolean;
        }>;

  }

  export namespace ObjectDataSubmitting {

    export namespace WithExpectedResponseData {

      export type CompoundParameter =
          URI_PathRawDefinition &
          URI_QueryParametersDefinition &
          Readonly<{
            HTTP_Method?: HTTP_Methods;
            HTTP_Headers?: HTTP_Headers;
            requestData: Readonly<ReadonlyParsedJSON_Object>;
            validResponseDataSpecification: RawObjectDataProcessor.ObjectDataSpecification;
            mustIncludeCookiesAndAuthenticationHeadersToRequest?: boolean;
          }>;

    }

    export namespace WithoutExpectedResponseData {

      export type CompoundParameter =
          URI_PathRawDefinition &
          URI_QueryParametersDefinition &
          Readonly<{
            HTTP_Method?: HTTP_Methods;
            HTTP_Headers?: HTTP_Headers;
            requestData: Readonly<ReadonlyParsedJSON_Object>;
            mustIncludeCookiesAndAuthenticationHeadersToRequest?: boolean;
          }>;

    }

  }

  export namespace RawObjectDataRetrieving {

    export type CompoundParameter =
        Readonly<{
          URI: string;
          HTTP_Method: HTTP_Methods;
          HTTP_Headers: HTTP_Headers;
          mustIncludeCookiesAndAuthenticationHeadersToRequest: boolean;
        }>;

  }

  export namespace GeneralizedObjectDataSubmitting {

    export type CompoundParameter =
        Readonly<{
          URI: string;
          HTTP_Method: HTTP_Methods;
          HTTP_Headers: HTTP_Headers;
          requestData: ReadonlyParsedJSON;
          mustExpectResponseData: boolean;
          mustIncludeCookiesAndAuthenticationHeadersToRequest: boolean;
        }>;

  }


  /* ━━━ Text Data (Including HTML and Other Code) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export namespace TextDataRetrieving {

    export type CompoundParameter =
        URI_PathRawDefinition &
        URI_QueryParametersDefinition &
        Readonly<{
          HTTP_Method?: HTTP_Methods;
          HTTP_Headers?: HTTP_Headers;
          requestData?: ReadonlyParsedJSON_Object;
          mustIncludeCookiesAndAuthenticationHeadersToRequest?: boolean;
        }>;

    export type NormalizedCompoundParameter =
        Readonly<{
          URI: string;
          HTTP_Method: HTTP_Methods;
          HTTP_Headers: HTTP_Headers;
          requestData?: ReadonlyParsedJSON_Object;
          mustIncludeCookiesAndAuthenticationHeadersToRequest: boolean;
        }>;

  }

  export type TextDataResponse =
      Readonly<
        (
          {
            isSuccessful: true;
            text: string;
          } |
          (
            { isSuccessful: false; } &
            (
              { errorObjectPayload: PossiblyReadonlyParsedJSON; } |
              { errorTextPayload: string; }
            )
          )
        ) &
        {
          HTTP_Status: number;
          HTTP_Headers: HTTP_Headers;
        }
      >;

}


export default AJAX_Service;
