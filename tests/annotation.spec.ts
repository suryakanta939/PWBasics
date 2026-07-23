/**
 * 
 * Annotation:
 * 
 * 1. test.skip()--> mark the test as irrelavant and it skip the test case
 * 
 * 2. test.only()---> it will only execute the test cases
 * 
 * 3. test.fail()--> it marks the test as failing test case
 * 
 * 4. test.fixme()-->Marks the test as faling test cases and PW will not run such test case
 * 
 * 5. test.slow()---> Marks the test as slow and triple the test timeout
 * 
 * 6.test.step()-->provide the test title for the test steps
 * 
 * 7.test.describe()--> it will group the test case and display the title of describe in report
 * 
 * 8. test.describe().configure({mode:'serial'}) ---> This is a configuration on file label and  will overriden the global cofiguration
 * 
 * 
*/