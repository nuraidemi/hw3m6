import countStore from "./store/store";

function App() {
  const count = countStore((store) => store.count);
  const incrementCount = countStore((s) => s.incrementCount);
  const decrementCount = countStore((s) => s.decrementCount);
  const reset = countStore((s) => s.reset);
  const fivecrementCount = countStore(s => s.fivecrementCount);
  const fivemincrementCount = countStore(s => s.fivemincrementCount);

  return (
    <>
      <h1>{count}</h1>
      <button
        onClick={() => {
          incrementCount();
        }}
      >
        +
      </button>

      <button
        onClick={() => {
          decrementCount();
        }}
      >
        -
      </button>
      <button
        onClick={() => {
          reset();
        }}
      >
        reset
      </button>
      <button
        onClick={() => {
          fivecrementCount();
        }}
      >
        +5
      </button>

      <button
        onClick={() => {
          fivemincrementCount();
        }}
      >
        -5
      </button>
    </>
  );
}

export default App;
