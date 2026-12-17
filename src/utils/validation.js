export const validateLogin = ({ login, password }) => {
  const errors = {};
  if (!login.trim()) errors.login = 'Введите логин';
  else if (login.trim().length < 3) errors.login = 'Минимум 3 символа';
  if (!password) errors.password = 'Введите пароль';
  else if (password.length < 3) errors.password = 'Минимум 3 символа';
  return errors;
};

export const validateItem = ({ name, category, quantity, price }) => {
  const errors = {};

  if (!String(name).trim()) errors.name = 'Введите название';
  else if (String(name).trim().length < 2) errors.name = 'Минимум 2 символа';

  if (!String(category).trim()) errors.category = 'Введите категорию';

  if (String(quantity).trim() === '') errors.quantity = 'Введите количество';
  else if (!Number.isInteger(Number(quantity))) errors.quantity = 'Только целое число';
  else if (Number(quantity) < 0) errors.quantity = 'Не может быть отрицательным';

  if (String(price).trim() === '') errors.price = 'Введите цену';
  else if (Number.isNaN(Number(price))) errors.price = 'Введите число';
  else if (Number(price) <= 0) errors.price = 'Цена должна быть больше 0';

  return errors;
};