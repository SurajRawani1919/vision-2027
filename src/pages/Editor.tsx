import { StagePlaceholder } from '../components/StagePlaceholder';

export default function Editor() {
  return (
    <StagePlaceholder
      step="Step 3 of 4 · Design your board"
      title={
        <>
          Your canvas is being <em>prepared.</em>
        </>
      }
      description="The interactive editor: image library, drag-and-drop canvas, resizable cards, text styling, themes, quotes and decorations."
      milestone="Coming in Milestones 2 & 3"
    />
  );
}
