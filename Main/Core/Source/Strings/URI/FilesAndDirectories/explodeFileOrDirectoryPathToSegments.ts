import replaceDoubleBackslashesWithForwardSlashes from "../../replaceDoubleBackslashesWithForwardSlashes";
import splitString from "../../splitString";


export function explodeFileOrDirectoryPathToSegments(targetPath: string): Array<string> {

  const targetPath__forwardSlashesSeparatorsOnly: string = replaceDoubleBackslashesWithForwardSlashes(targetPath);

  return [
    ...targetPath__forwardSlashesSeparatorsOnly.startsWith("/") ? [ "/" ] : [],
    ...splitString(targetPath__forwardSlashesSeparatorsOnly, "/").
        filter((pathSegment: string): boolean => pathSegment.length > 0)
  ];

}


export default explodeFileOrDirectoryPathToSegments;
