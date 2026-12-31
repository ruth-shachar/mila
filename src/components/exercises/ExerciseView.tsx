import type { Exercise } from '../../content/types';
import ChoiceExerciseView from './ChoiceExerciseView';
import DialogueExerciseView from './DialogueExerciseView';
import FillExerciseView from './FillExerciseView';
import StoryExerciseView from './StoryExerciseView';
import ListenExerciseView from './ListenExerciseView';
import MatchExerciseView from './MatchExerciseView';
import OrderExerciseView from './OrderExerciseView';
import PictureExerciseView from './PictureExerciseView';
import SpeakExerciseView, { type SpeakMode } from './SpeakExerciseView';
import VideoExerciseView from './VideoExerciseView';
import WriteExerciseView from './WriteExerciseView';
import PodcastExerciseView from './PodcastExerciseView';
import { FactCardView, LearnCardView, WordsCardView } from './TeachingViews';

type Props = {
  exercise: Exercise;
  checked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
  onSpeakModeChange?: (mode: SpeakMode) => void; // רק בתרגיל דיבור
  onInput?: () => void; // התחילו לענות ועוד לא סיימו (סרטון, סיפור, שיחה, התאמה, דיבור)
};

// "מרכזייה": מקבלת תרגיל מכל סוג ומציגה את הרכיב המתאים לו.
// סוג תרגיל חדש = עוד case כאן.
export default function ExerciseView({ exercise, checked, onAnswerChange, onSpeakModeChange, onInput }: Props) {
  switch (exercise.type) {
    case 'choice':
      return (
        <ChoiceExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} />
      );
    case 'order':
      return (
        <OrderExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} />
      );
    case 'listen':
      return (
        <ListenExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} />
      );
    case 'match':
      return (
        <MatchExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} onInput={onInput} />
      );
    case 'fill':
      return (
        <FillExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} />
      );
    case 'dialogue':
      return (
        <DialogueExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} onInput={onInput} />
      );
    case 'story':
      return (
        <StoryExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} onInput={onInput} />
      );
    case 'picture':
      return (
        <PictureExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} />
      );
    // שלבי לימוד: אין תשובה, רק כרטיס
    case 'learn':
      return <LearnCardView exercise={exercise} />;
    case 'words':
      return <WordsCardView exercise={exercise} />;
    case 'fact':
      return <FactCardView exercise={exercise} />;
    case 'video':
      return (
        <VideoExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} onInput={onInput} />
      );
    case 'speak':
      return (
        <SpeakExerciseView
          exercise={exercise}
          checked={checked}
          onAnswerChange={onAnswerChange}
          onModeChange={onSpeakModeChange}
          onInput={onInput}
        />
      );
    case 'podcast':
      return (
        <PodcastExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} onInput={onInput} />
      );
    case 'write':
      return (
        <WriteExerciseView exercise={exercise} checked={checked} onAnswerChange={onAnswerChange} />
      );
  }
}
