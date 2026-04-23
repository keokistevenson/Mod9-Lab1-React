import type { AlertBoxProps } from '../../types';

/**
 * AlertBox Component
 *
 * Displays a message with a specific alert type.
 *
 * Example Usage:
 *
 * <AlertBox type="success" message="You got-er done!" />
 *
 * <AlertBox
 *   type="error"
 *   message="You are WRONG!!!!"
 *   onClose={() => console.log('closed')}
 * >
 *   <p>Additional details here</p>
 * </AlertBox>
 */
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