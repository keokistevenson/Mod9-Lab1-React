import type { UserProfileCardProps } from '../../types';

// Different parameter used instead of destructuring to demonstrate both approaches to accessing props.
function UserProfileCard(prop: UserProfileCardProps) {
  return (
    <div>
        <img src={prop.user.avatarUrl} alt={`${prop.user.name}'s avatar`} style={{ width: '100px', height: '100px', borderRadius: '50%' }} />   
        <h1>{prop.user.name}</h1>
        {prop.showEmail && <p>Email: {prop.user.email}</p>}
        {prop.showRole && <p>Role: {prop.user.role}</p>}
        {prop.onEdit && <button onClick={() => prop.onEdit?.(prop.user.id)}>Edit Profile</button>}
        {prop.children}
    </div>
  );
}
 
export default UserProfileCard;