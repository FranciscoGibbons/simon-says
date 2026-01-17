import { useEffect, useState } from "react";
import UiGame from "./components/ui-game";
import Modal from "./components/modal";
import Record from "./components/record";

const greenBoop = new Audio(
  "https://s3.amazonaws.com/freecodecamp/simonSound1.mp3"
);
const redBoop = new Audio(
  "https://s3.amazonaws.com/freecodecamp/simonSound2.mp3"
);
const yellowBoop = new Audio(
  "https://s3.amazonaws.com/freecodecamp/simonSound3.mp3"
);
const blueBoop = new Audio(
  "https://s3.amazonaws.com/freecodecamp/simonSound4.mp3"
);

const sounds = [greenBoop, redBoop, yellowBoop, blueBoop];

const generateRandomNumberBetweenZeroAndThree = () => {
  return Math.floor(Math.random() * 4);
};

const App: React.FC = () => {
  const [count, setCount] = useState(0);
  const [sequence, setSequence] = useState<number[]>([]);
  const [turn, setTurn] = useState(0);
  const [actualButton, setActualButton] = useState(-1);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [showModal, setShowModal] = useState(true);
  const [messageModal, setMessageModal] = useState("Bienvenido a Simón Dice");
  const [record, setRecord] = useState(Number(localStorage.getItem("record")) || 0);

  useEffect(() => {
    if (!showModal) {
      startGame();
    }
  }, [showModal]);

  useEffect(() => {
    if (userSequence.length === sequence.length && userSequence.length > 0) {
      newRound(userSequence, sequence);
    }
  }, [userSequence, sequence]);

  useEffect(() => {
    if (actualButton === -1) return;
    sounds[actualButton].play();
  }, [actualButton]);

  useEffect(() => {
    if (count > Number(record)) {
      setRecord(count);
      localStorage.setItem("record", count.toString());
    }
  }, [count]);

  const startGame = () => {
    setCount(0);
    setTurn(0);
    setUserSequence([]);
    const initialSequence = [generateRandomNumberBetweenZeroAndThree()];
    setSequence(initialSequence);
    setTimeout(() => playSequence(initialSequence), 500);
  };

  const playSequence = (seq: number[]) => {
    seq.forEach((color, index) => {
      setTimeout(() => {
        setActualButton(color);
        setTimeout(() => {
          setActualButton(-1);
        }, 500);
      }, (index + 1) * 1000);
    });

    setTimeout(() => {
      setTurn(1);
    }, seq.length * 1000 + 500);
  };

  const handleClick = (index: number) => {

    if (sequence[userSequence.length] !== index) {
      setMessageModal("Perdiste :(");
      setShowModal(true);

      return
    }

    setUserSequence((prevUserSequence) => [...prevUserSequence, index]);
    setActualButton(index);
    setTimeout(() => {
      setActualButton(-1);
    }, 500);

     if (userSequence.length + 1 === sequence.length) {
      newRound(userSequence, sequence);
    }
  };

  const newRound = (userSequence: number[], sequence: number[]) => {
    if (userSequence.length === sequence.length) {
      if (JSON.stringify(userSequence) === JSON.stringify(sequence)) {
        if (userSequence.length !== 0) {
          setCount((prevCount) => prevCount + 1);

          const newSequence = [
            ...sequence,
            generateRandomNumberBetweenZeroAndThree(),
          ];
          setSequence(newSequence);
          setTimeout(() => {
            playSequence(newSequence);
          }, 1000);
        }

        setUserSequence([]);
        setTurn(0);
      } else {
        setMessageModal("Perdiste");
        setShowModal(true);
      }
    }
  };

  return (
    <div
      className={`${
        turn === 0 && !showModal ? "pointer-events-none" : ""
      } flex justify-center items-center min-h-screen bg-gray-900`}
    > 
      <Record record={record} />
      <Modal show={showModal} onClose={() => setShowModal(false)} message={messageModal} />
      <UiGame
        count={count}
        actualButton={actualButton}
        handleClick={handleClick}
      />
    </div>
  );
};

export default App;
