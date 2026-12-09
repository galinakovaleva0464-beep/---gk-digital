import { Check, Copy } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { services } from '../data/services';
import { getPublicContacts, siteConfig } from '../data/siteConfig';
import { MessengerIcon } from './MessengerIcon';

type FormState = {
  name: string;
  channel: string;
  contact: string;
  projectType: string;
  task: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const emptyForm: FormState = {
  name: '',
  channel: '',
  contact: '',
  projectType: '',
  task: '',
};

const projectTypes = [
  ...services.map((service) => ({ id: service.id, label: service.title })),
  { id: 'other', label: 'Другое' },
];

function channelLabel(id: string) {
  return siteConfig.contactMethods.find((method) => method.id === id)?.label ?? id;
}

function projectLabel(id: string) {
  return projectTypes.find((type) => type.id === id)?.label ?? id;
}

function buildMessage(form: FormState) {
  return [
    'Обращение с сайта GK DIGITAL',
    '',
    `Имя: ${form.name.trim()}`,
    `Способ обратной связи: ${channelLabel(form.channel)}`,
    `Контакт: ${form.contact.trim()}`,
    `Тип проекта: ${projectLabel(form.projectType)}`,
    'Описание задачи:',
    form.task.trim(),
  ].join('\n');
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = 'Укажите имя.';
  if (!form.channel) errors.channel = 'Выберите способ обратной связи.';
  if (!form.contact.trim()) errors.contact = 'Укажите контакт.';
  if (!form.projectType) errors.projectType = 'Выберите тип проекта.';
  if (!form.task.trim()) errors.task = 'Опишите задачу.';
  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [composed, setComposed] = useState('');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setComposed('');
    setCopyState('idle');
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setComposed('');
      return;
    }
    setComposed(buildMessage(form));
    setCopyState('idle');
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(composed);
      setCopyState('copied');
    } catch {
      setCopyState('manual');
    }
  }

  const messenger = getPublicContacts().find((contact) => contact.id === form.channel);

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <p className="form-note">
        Заполните поля и сформируйте текст. Затем скопируйте его и отправьте в выбранный мессенджер. Сайт сообщение не отправляет.
      </p>
      <label className="field">
        <span>Имя</span>
        <input
          name="name"
          autoComplete="name"
          value={form.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'error-name' : undefined}
          onChange={(event) => update('name', event.target.value)}
        />
        {errors.name ? (
          <small className="field-error" id="error-name">
            {errors.name}
          </small>
        ) : null}
      </label>
      <label className="field">
        <span>Способ обратной связи</span>
        <select
          name="channel"
          value={form.channel}
          aria-invalid={Boolean(errors.channel)}
          aria-describedby={errors.channel ? 'error-channel' : undefined}
          onChange={(event) => update('channel', event.target.value)}
        >
          <option value="">Выберите</option>
          {siteConfig.contactMethods.map((method) => (
            <option key={method.id} value={method.id}>
              {method.label}
            </option>
          ))}
        </select>
        {errors.channel ? (
          <small className="field-error" id="error-channel">
            {errors.channel}
          </small>
        ) : null}
      </label>
      <label className="field">
        <span>Контакт</span>
        <input
          name="contact"
          autoComplete="off"
          value={form.contact}
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? 'error-contact' : undefined}
          onChange={(event) => update('contact', event.target.value)}
        />
        {errors.contact ? (
          <small className="field-error" id="error-contact">
            {errors.contact}
          </small>
        ) : null}
      </label>
      <label className="field">
        <span>Тип проекта</span>
        <select
          name="projectType"
          value={form.projectType}
          aria-invalid={Boolean(errors.projectType)}
          aria-describedby={errors.projectType ? 'error-project' : undefined}
          onChange={(event) => update('projectType', event.target.value)}
        >
          <option value="">Выберите</option>
          {projectTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.label}
            </option>
          ))}
        </select>
        {errors.projectType ? (
          <small className="field-error" id="error-project">
            {errors.projectType}
          </small>
        ) : null}
      </label>
      <label className="field">
        <span>Описание задачи</span>
        <textarea
          name="task"
          value={form.task}
          aria-invalid={Boolean(errors.task)}
          aria-describedby={errors.task ? 'error-task' : undefined}
          onChange={(event) => update('task', event.target.value)}
        />
        {errors.task ? (
          <small className="field-error" id="error-task">
            {errors.task}
          </small>
        ) : null}
      </label>
      <button className="btn btn-primary" type="submit">
        Сформировать текст обращения
      </button>
      {composed ? (
        <div className="composed-block">
          <label className="field">
            <span>Текст обращения</span>
            <textarea className="composed" readOnly value={composed} />
          </label>
          <div className="composed-actions">
            <button className="btn btn-secondary" type="button" onClick={copyText}>
              {copyState === 'copied' ? <Check size={18} /> : <Copy size={18} />}
              Скопировать текст
            </button>
            {messenger ? (
              <a className="btn btn-primary messenger-btn" href={messenger.href} target="_blank" rel="noopener noreferrer">
                <MessengerIcon name={messenger.id} />
                Открыть {messenger.label}
              </a>
            ) : null}
          </div>
          {copyState === 'copied' ? (
            <p className="copy-status" role="status">
              Текст скопирован. Вставьте его в чат и отправьте сами — сайт сообщение не отправляет.
            </p>
          ) : null}
          {copyState === 'manual' ? (
            <p className="copy-status" role="status">
              Не удалось скопировать автоматически. Выделите текст выше и скопируйте его вручную.
            </p>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
