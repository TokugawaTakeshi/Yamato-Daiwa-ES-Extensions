import isUndefined from "../../../../TypeGuards/EmptyTypes/isUndefined";
import Logger from "../../../../Logging/Logger";
import UnexpectedEventError from "../../../../Errors/UnexpectedEvent/UnexpectedEventError";


export default function getLastExtensionOfFileNameByPath(
  compoundParameter: Readonly<{
    targetPath: string;
    withLeadingDot: boolean;
  }>
): string | null;

export default function getLastExtensionOfFileNameByPath(
  compoundParameter: Readonly<{
    targetPath: string;
    withLeadingDot: boolean;
    mustThrowErrorIfLastPathSegmentHasNotDots: true;
  }>
): string;


export default function getLastExtensionOfFileNameByPath(
  compoundParameter: Readonly<{
    targetPath: string;
    withLeadingDot: boolean;
    mustThrowErrorIfLastPathSegmentHasNotDots?: true;
  }>
): string | null {

  const lastFileNameExtensionWithoutLeadingDot: string | undefined = (/.(?<lastFileNameExtensionWithoutLeadingDot>\w+)$/u).
      exec(compoundParameter.targetPath)?.
      groups?.
      lastFileNameExtensionWithoutLeadingDot;

  if (isUndefined(lastFileNameExtensionWithoutLeadingDot)) {

    if (compoundParameter.mustThrowErrorIfLastPathSegmentHasNotDots === true) {
      Logger.throwErrorWithFormattedMessage({
        errorInstance: new UnexpectedEventError(
          `Contrary to expectations, the path ${ compoundParameter.targetPath } has not the file name extension.`
        ),
        title: UnexpectedEventError.localization.defaultTitle,
        occurrenceLocation: "getLastExtensionOfFileName(compoundParameter)"
      });
    }


    return null;

  }


  return lastFileNameExtensionWithoutLeadingDot;

}
