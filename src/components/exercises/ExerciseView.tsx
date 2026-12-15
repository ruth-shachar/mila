import type { Exercise } from '../../content/types';
import ChoiceExerciseView from './ChoiceExerciseView';
import OrderExerciseView from './OrderExerciseView';

type Props = {
  exercise: Exercise;
  checked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// "מרכזייה": מקבלת תרגיל מכל סוג ומציגה את הרכיב המתאים לו.
// סוג תרגיל חדש = עוד case כאן.
export default function ExerciseView({ exercise, checked, onAnswerChange }: Props) {
  switch (exercise.type) {
    case 'choice':
      return (
        <ChoiceExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} />
      );
    case 'order':
      return (
        <OrderExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} />
      );
  }
}
