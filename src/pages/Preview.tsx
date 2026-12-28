import { StagePlaceholder } from '../components/StagePlaceholder';

export default function Preview() {
  return (
    <StagePlaceholder
      step="Step 4 of 4 · Preview & export"
      title={
        <>
          See your future, <em>beautifully.</em>
        </>
      }
      description="A clean, control-free preview of your board, with PNG, JPG and HTML export in 4:5, 9:16 and 16:9."
      milestone="Coming in Milestone 4"
    />
  );
}
