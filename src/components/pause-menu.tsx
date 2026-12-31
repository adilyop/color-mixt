import { Overlay } from '@/components/overlay';
import { PrimaryButton } from '@/components/primary-button';
import { fr } from '@/i18n/fr';

type PauseMenuProps = {
  onResume: () => void;
  onRestart: () => void;
  onQuit: () => void;
};

export function PauseMenu({ onResume, onRestart, onQuit }: PauseMenuProps) {
  return (
    <Overlay title={fr.game.pause}>
      <PrimaryButton label={fr.game.resume} onPress={onResume} />
      <PrimaryButton label={fr.game.restart} variant="secondary" onPress={onRestart} />
      <PrimaryButton label={fr.game.quit} variant="secondary" onPress={onQuit} />
    </Overlay>
  );
}
