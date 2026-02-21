import UserGreeting from './UserGreeting.jsx';

function List() {
  const items = ['Apple', 'Banana', 'Orange'];

  return (
    <div>
      <UserGreeting username="Sathish" isLoggedIn={true} />
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default List;
