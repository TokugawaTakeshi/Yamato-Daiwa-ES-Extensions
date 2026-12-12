import { replaceArrayElementsByIndexes, Logger } from "../../../../Source";
import Testing from "node:test";
import Assert from "node:assert";


type Product = {
  title: string;
  price: number;
};

function getConstantSampleArray(): Array<Product> {
  return [
    { title: "ALPHA", price: 100 },
    { title: "BRAVO", price: 500 },
    { title: "CHARLIE", price: 1000 },
    { title: "DELTA", price: 1500 }
  ];
}


Testing.

    suite(
      replaceArrayElementsByIndexes.name,
      async (): Promise<void> => {

        await Promise.all([

          Testing.suite(
            "Single Replacement",
            async (): Promise<void> => {

              await Promise.all([

                Testing.suite(
                  "Mutable",
                  async (): Promise<void> => {

                    const initialArray: Array<Product> = getConstantSampleArray();

                    const result: Array<Product> =
                        replaceArrayElementsByIndexes({
                          targetArray: initialArray,
                          mutably: true,
                          index: 2,
                          newElement: { title: "GOLF", price: 2000 }
                        });

                    await Promise.all([

                      Testing.test(
                        "The result array is deeply equals to the expected one",
                        (): void => {

                          Assert.deepStrictEqual(
                            result,
                            [
                              { title: "ALPHA", price: 100 },
                              { title: "BRAVO", price: 500 },
                              { title: "GOLF", price: 2000 },
                              { title: "DELTA", price: 1500 }
                            ]
                          );

                        }
                      ),

                      Testing.test(
                        "The initial array has mutated",
                        (): void => {
                          Assert.notDeepStrictEqual(initialArray, getConstantSampleArray());
                          Assert.deepEqual(initialArray, result);
                        }
                      )

                    ]);

                  }
                ),

                Testing.suite(
                  "Immutable",
                  async (): Promise<void> => {

                    const initialArray: ReadonlyArray<Product> = getConstantSampleArray();

                    const result: Array<Product> =
                        replaceArrayElementsByIndexes({
                          targetArray: initialArray,
                          mutably: false,
                          index: 2,
                          newElement: { title: "GOLF", price: 2000 }
                        });

                    await Promise.all([

                      Testing.test(
                        "The result array is deeply equals to the expected one",
                        (): void => {

                          Assert.deepStrictEqual(
                            result,
                            [
                              { title: "ALPHA", price: 100 },
                              { title: "BRAVO", price: 500 },
                              { title: "GOLF", price: 2000 },
                              { title: "DELTA", price: 1500 }
                            ]
                          );

                        }
                      ),

                      Testing.test(
                        "The initial array has not mutated",
                        (): void => {
                          Assert.deepStrictEqual(initialArray, getConstantSampleArray());
                          Assert.notDeepStrictEqual(initialArray, result);
                        }
                      )

                    ]);

                  }
                )

              ]);

            }
          ),

          Testing.suite(
            "Immutable Replacement",
            async (): Promise<void> => {

              await Promise.all([

                Testing.suite(
                  "Mutable",
                  async (): Promise<void> => {

                    const initialArray: Array<Product> = getConstantSampleArray();

                    const result: Array<Product> =
                        replaceArrayElementsByIndexes({
                          targetArray: initialArray,
                          mutably: true,
                          replacements: [
                            { index: 2, newElement: { title: "GOLF", price: 2000 } },
                            { index: 3, newElement: { title: "HOTEL", price: 5000 } }
                          ]
                        });

                    await Promise.all([

                      Testing.test(
                        "The result array is deeply equals to the expected one",
                        (): void => {

                          Assert.deepStrictEqual(
                            result,
                            [
                              { title: "ALPHA", price: 100 },
                              { title: "BRAVO", price: 500 },
                              { title: "GOLF", price: 2000 },
                              { title: "HOTEL", price: 5000 }
                            ]
                          );

                        }
                      ),

                      Testing.test(
                        "The initial array has mutated",
                        (): void => {
                          Assert.notDeepStrictEqual(initialArray, getConstantSampleArray());
                          Assert.deepEqual(initialArray, result);
                        }
                      )

                    ]);

                  }
                ),

                Testing.suite(
                  "Immutable",
                  async (): Promise<void> => {

                    const initialArray: Array<Product> = getConstantSampleArray();

                    const result: Array<Product> =
                        replaceArrayElementsByIndexes({
                          targetArray: initialArray,
                          mutably: false,
                          replacements: [
                            { index: 2, newElement: { title: "GOLF", price: 2000 } },
                            { index: 3, newElement: { title: "HOTEL", price: 5000 } }
                          ]
                        });

                    await Promise.all([

                      Testing.test(
                        "The result array is deeply equals to the expected one",
                        (): void => {

                          Assert.deepStrictEqual(
                            result,
                            [
                              { title: "ALPHA", price: 100 },
                              { title: "BRAVO", price: 500 },
                              { title: "GOLF", price: 2000 },
                              { title: "HOTEL", price: 5000 }
                            ]
                          );

                        }
                      ),

                      Testing.test(
                        "The initial array has mutated",
                        (): void => {
                          Assert.deepStrictEqual(initialArray, getConstantSampleArray());
                          Assert.notDeepStrictEqual(initialArray, result);
                        }
                      )

                    ]);

                  }
                )

              ]);

            }
          )

        ]);

      }
    ).

    catch(Logger.logPromiseError);
