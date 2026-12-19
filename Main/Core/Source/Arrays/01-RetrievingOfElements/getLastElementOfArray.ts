import isUndefined from "../../TypeGuards/EmptyTypes/isUndefined";
import Logger from "../../Logging/Logger";
import UnexpectedEventError from "../../Errors/UnexpectedEvent/UnexpectedEventError";


export function getLastElementOfArray<ArrayElement>(targetArray: ReadonlyArray<ArrayElement>): ArrayElement | null;

export function getLastElementOfArray<ArrayElement>(
  targetArray: ReadonlyArray<ArrayElement>,
  options: Readonly<{ mustThrowErrorIfArrayIsEmpty: true; }>
): ArrayElement;


export function getLastElementOfArray<ArrayElement>(
  targetArray: ReadonlyArray<ArrayElement>,
  options?: Readonly<{ mustThrowErrorIfArrayIsEmpty: true; }>
): ArrayElement | null {

  const lastElementOfTargetArray: ArrayElement | undefined = targetArray[targetArray.length - 1];

  if (isUndefined(lastElementOfTargetArray)) {

    if (options?.mustThrowErrorIfArrayIsEmpty === true) {
      Logger.throwErrorWithFormattedMessage({
        errorInstance:
            new UnexpectedEventError(
              "Contrary to expectations, target array is empty thus there is no the last element can be accessed."
            ),
        title: UnexpectedEventError.localization.defaultTitle,
        occurrenceLocation: "getLastElementOfArray(targetArray, options)"
      });
    }


    return null;

  }


  return lastElementOfTargetArray;

}


export default getLastElementOfArray;
