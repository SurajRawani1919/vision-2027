import { StagePlaceholder } from '../components/StagePlaceholder';

export default function GoalDetails() {
  return (
    <StagePlaceholder
      step="Step 2 of 4 · Define your goals"
      title={
        <>
          Give every goal a <em>voice.</em>
        </>
      }
      description="For each category you'll write a goal title, a personal description, the achievement you're chasing, a motivational caption and a target date."
      milestone="Coming in Milestone 2"
    />
  );
}
