import React, { useState } from "react";
import styles from "./AdvancedFiltersModal.module.css";

export default function AdvancedFiltersModal({ initial = {}, onClose, onApply }) {
  const [interfaceName, setInterfaceName] = useState(initial.interfaceName || "");
  const [integrationKey, setIntegrationKey] = useState(initial.integrationKey || "");
  const [status, setStatus] = useState(initial.status || "");

  function apply() {
    const f = {};
    if (interfaceName) f.interfaceName = interfaceName;
    if (integrationKey) f.integrationKey = integrationKey;
    if (status) f.status = status;
    onApply(f);
  }

  return (
    <div className={styles.modalWrapper}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>Advanced Filters</div>
        <div className={styles.inputGroup}>
          <label>Interface Name</label>
          <input value={interfaceName} onChange={e => setInterfaceName(e.target.value)} />

          <label>Integration Key</label>
          <input value={integrationKey} onChange={e => setIntegrationKey(e.target.value)} />

          <label>Status</label>
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">Any</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="WARNING">WARNING</option>
            <option value="ERROR">ERROR</option>
            <option value="CRITICAL">CRITICAL</option>
          </select>
        </div>

        <div className={styles.buttons}>
          <button className="cancelBtn" onClick={onClose}>Cancel</button>
          <button className="applyBtn" onClick={apply}>Apply</button>
        </div>
      </div>
    </div>
  );
}
