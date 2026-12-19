import isNaturalNumberOrZero from "../../TypeGuards/Numbers/isNaturalNumberOrZero";
import isNaturalNumber from "../../TypeGuards/Numbers/isNaturalNumber";
import Logger from "../../Logging/Logger";
import InvalidParameterValueError from "../../Errors/InvalidParameterValue/InvalidParameterValueError";


export function createArrayOfNaturalNumbers(
  {

    elementsCount,
    isDescendingOrder = false,

    /* eslint-disable-next-line no-nested-ternary --
     * The expanded version will require to make the `startingNumber` the let-variable what is undesirable for parameters. */
    startingNumber = isDescendingOrder ? (elementsCount === 0 ? 1 : elementsCount) : 1

  }:
      Readonly<{
        elementsCount: number;
        isDescendingOrder?: boolean;
        startingNumber?: number;
      }>
): Array<number> {

  if (!isNaturalNumberOrZero(elementsCount)) {
    Logger.throwErrorWithFormattedMessage({
      errorInstance: new InvalidParameterValueError({
        parameterNumber: 1,
        parameterName: "options",
        messageSpecificPart:
            `The \`elementsCount\` must be the natural number or zero while ${ elementsCount } has been specified.`
      }),
      title: InvalidParameterValueError.localization.defaultTitle,
      occurrenceLocation: "createArrayOfNaturalNumbers(options)"
    });
  }


  if (!isNaturalNumber(startingNumber)) {
    Logger.throwErrorWithFormattedMessage({
      errorInstance: new InvalidParameterValueError({
        parameterNumber: 1,
        parameterName: "options",
        messageSpecificPart:
            `The \`startingNumber\` must the natural number while ${ elementsCount } has been specified.`
      }),
      title: InvalidParameterValueError.localization.defaultTitle,
      occurrenceLocation: "createArrayOfNaturalNumbers(options)"
    });
  }


  if (isDescendingOrder && startingNumber < elementsCount) {
    Logger.throwErrorWithFormattedMessage({
      errorInstance: new InvalidParameterValueError({
        parameterNumber: 1,
        parameterName: "options",
        messageSpecificPart:
            `The specified \`startingNumber\` ${ startingNumber } is smaller than requested ${ elementsCount } ` +
              "elements count. " +
            "The monotonically decreasing array of natural numbers could not be created with such conditions."
      }),
      title: InvalidParameterValueError.localization.defaultTitle,
      occurrenceLocation: "createArrayOfNaturalNumbers(options)"
    });
  }


  return Array.from(new Array(elementsCount).keys()).
      map(
        (elementAsIndex: number): number =>
            startingNumber + (isDescendingOrder ? -elementAsIndex : elementAsIndex)
      );

}


export default createArrayOfNaturalNumbers;

