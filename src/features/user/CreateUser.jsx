import { useState } from 'react';
import Button from '../../Ui/Button';
import Menu from '../menu/Menu';

function CreateUser() {
  const [username, setUsername] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form   onSubmit={handleSubmit}>
      <p className='mb-4 text-sm md:text-base text-stone-600'>👋 Welcome! Please start by telling us your name:</p>

      <input
        type="text"
        placeholder="Your full name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className='w-72 input mb-4' 
      />

      {username !== '' && (
        <div > 
          <Button to='/menu' type="primary">Start Ordering </Button>
        </div>
      )}
    </form>
  );
}

export default CreateUser;
