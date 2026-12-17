import React from 'react';
import Modal from './common/Modal.jsx';

/**
 * Domanda mostrata al primo accesso a un account ancora vuoto, quando nel browser
 * ci sono progressi fatti senza account: portarli nell'account o lasciarli all'ospite.
 * Non si chiude senza una scelta: finché non risponde, nulla viene salvato sul server.
 */
export default function GuestTransferModal({ show, onAccept, onDecline }) {
  return (
    <Modal
      show={show}
      onHide={onDecline}
      closable={false}
      size="md"
      title="Progressi fatti senza account"
      headerIcon="sync_alt"
      onConfirm={onAccept}
      confirmText="Sì, portali nell'account"
      onCancel={onDecline}
      cancelText="No, lasciali qui"
    >
      <p className="mb-2">
        Su questo browser ci sono esercizi svolti senza account.
        Vuoi portarli in questo account?
      </p>
      <p className="mb-0 text-secondary">
        Se scegli sì, passano all&apos;account e non restano più come ospite.
        Se scegli no, l&apos;account parte da zero e i progressi restano a chi usa l&apos;app senza account.
      </p>
    </Modal>
  );
}
