const MAP = [
  [/invalid login credentials|invalid credentials/i, 'Email ou palavra-passe incorretos.'],
  [/verify your email|email not confirmed/i, 'Confirma o teu email antes de entrar.'],
  [/already registered|already exists|already been registered/i, 'Já existe uma conta com este email.'],
  [/invalid.*(otp|code|token)|otp.*(invalid|expired)|token has expired/i, 'Código inválido ou expirado.'],
  [/password.*(least|short|weak)/i, 'A palavra-passe é demasiado curta ou fraca.'],
  [/rate limit|too many/i, 'Demasiadas tentativas. Tenta novamente dentro de instantes.'],
  [/network|failed to fetch/i, 'Sem ligação. Verifica a internet e tenta novamente.'],
  [/error sending|sending (confirmation|email)|smtp/i, 'Não foi possível enviar o email de confirmação. Tenta novamente mais tarde.'],
  [/signups? not allowed|signup.*disabled/i, 'O registo de novas contas está desativado.'],
  [/database error|saving new user/i, 'Erro ao criar a conta na base de dados. Contacta o suporte.'],
];

export function translateAuthError(err, fallback) {
  const msg = (err && err.message) || '';
  const hit = MAP.find(([re]) => re.test(msg));
  if (hit) return hit[1];
  console.error('Auth error:', err);
  return msg ? `${fallback} (${msg})` : fallback;
}