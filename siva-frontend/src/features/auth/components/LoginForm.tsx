import type { FormEvent } from 'react';

import { AlertMessage } from '../../../components/ui/AlertMessage';
import { Button } from '../../../components/ui/Button';
import { useLoginForm } from '../hooks/use-login-form';
import type { LoginFormValues } from '../hooks/use-login-form';
import { PasswordField } from './PasswordField';
import { TextField } from './TextField';

interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void>;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const { values, errors, formError, isSubmitting, setField, handleSubmit } = useLoginForm({ onSubmit });

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    void handleSubmit(event);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <TextField
        name="email"
        label="E-mail"
        type="email"
        value={values.email}
        onChange={(value) => setField('email', value)}
        error={errors.email}
        autoComplete="email"
        placeholder="voce@empresa.com.br"
        disabled={isSubmitting}
      />

      <PasswordField
        name="senha"
        label="Senha"
        value={values.senha}
        onChange={(value) => setField('senha', value)}
        error={errors.senha}
        autoComplete="current-password"
        placeholder="••••••••"
        disabled={isSubmitting}
      />

      {formError ? <AlertMessage tone="danger">{formError}</AlertMessage> : null}

      <Button type="submit" variant="ink" size="lg" loading={isSubmitting} className="w-full">
        {isSubmitting ? 'Entrando…' : 'Entrar'}
      </Button>
    </form>
  );
}
