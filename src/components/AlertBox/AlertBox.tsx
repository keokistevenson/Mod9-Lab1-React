import type { AlertBoxProps } from '../../types';


function AlertBox({ type, message, onClose, children }: AlertBoxProps) {
  return (
    <div>
      <div>
        <strong>{type.toUpperCase()}</strong>

        {/* Main message */}
        <p>{message}</p>

        {/* Close button: only shown if onClose prop is provided */}
        {onClose && <button onClick={onClose}>X</button>}

      </div>
      {children}
    </div>
  );
}
 
export default AlertBox;