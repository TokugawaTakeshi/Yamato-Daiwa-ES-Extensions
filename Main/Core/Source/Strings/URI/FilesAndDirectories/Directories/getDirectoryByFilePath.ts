import replaceDoubleBackslashesWithForwardSlashes from "../../../replaceDoubleBackslashesWithForwardSlashes";
import explodeFileOrDirectoryPathToSegments from "../explodeFileOrDirectoryPathToSegments";
import getLastElementOfArray from "../../../../Arrays/01-RetrievingOfElements/getLastElementOfArray";


export function getDirectoryByFilePath(
  {
    targetPath,
    ambiguitiesResolution
  }:
      Readonly<{
        targetPath: string;
        ambiguitiesResolution: Readonly<{
          mustConsiderLastSegmentStartingWithDotAsDirectory: boolean;
          mustConsiderLastSegmentWithNonLeadingDotAsDirectory: boolean;
          mustConsiderLastSegmentWithoutDotsAsFileNameWithoutExtension: boolean;
        }>;
      }>
): string {

  const targetPath__forwardSlashesSeparatorsOnly: string = replaceDoubleBackslashesWithForwardSlashes(targetPath);

  const pathSegments: Array<string> = explodeFileOrDirectoryPathToSegments(targetPath__forwardSlashesSeparatorsOnly);

  if (pathSegments.length === 1 && pathSegments[0] === ".") {
    return "/";
  }


  const lastPathSegment: string = getLastElementOfArray(pathSegments, { mustThrowErrorIfArrayIsEmpty: true });

  if (lastPathSegment.startsWith(".")) {

    return ambiguitiesResolution.mustConsiderLastSegmentStartingWithDotAsDirectory ?
        targetPath__forwardSlashesSeparatorsOnly :
        pathSegments.slice(0, -1).join("/");

  }


  if (lastPathSegment.includes(".")) {

    return ambiguitiesResolution.mustConsiderLastSegmentWithNonLeadingDotAsDirectory ?
        targetPath__forwardSlashesSeparatorsOnly :
        pathSegments.slice(0, -1).join("/");

  }


  return ambiguitiesResolution.mustConsiderLastSegmentWithoutDotsAsFileNameWithoutExtension ?
      pathSegments.slice(0, -1).join("/") :
      targetPath__forwardSlashesSeparatorsOnly;

}


export default getDirectoryByFilePath;
