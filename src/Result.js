function Result({ secretNum, term }) {
  let result = "";

  if (term !== undefined && term !== "") {
    const numberTerm = Number(term);

    if (isNaN(numberTerm)) {
      result = "Enter a valid input";
    } else if (numberTerm > secretNum) {
      result = "higher";
    } else if (numberTerm < secretNum) {
      result = "lower";
    } else if (numberTerm === secretNum) {
      result = "yipee! Guessed Correctly";
    }
  }

  return (
    <h1 className="mt-5 text-white text-lg font-bold">
      You Guessed : {result}
    </h1>
  );
}

export default Result;
