import './App.css';
import Input from './components/Input/Input';

const App = () => {
  return (
    <>
      <Input
        labelText="Имя пользователя"
        id="user_name"
        type="text"
        placeholder="Введите ваше имя"
        className="field"
      />
      <Input
        labelText="Email"
        id="user_email"
        type="text"
        placeholder="Введите ваш email"
        className="field"
      />
      <Input
        labelText="Пароль"
        id="user_password"
        type="text"
        placeholder="Введите ваш пароль"
        className="field"
      />
    </>
  );
};

export default App;
