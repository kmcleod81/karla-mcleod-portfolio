import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';

test('renders the homepage heading', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: /from concept to code/i })
  ).toBeInTheDocument();
});

test('navigation links point to sections on the page', () => {
  const { container } = render(<App />);
  const links = screen
    .getByRole('navigation')
    .querySelectorAll('a');
  expect(links).toHaveLength(3);
  links.forEach((link) => {
    expect(container.querySelector(link.getAttribute('href'))).not.toBeNull();
  });
});

test('scrolling moves the banner scenery', async () => {
  const { container } = render(<App />);
  const hero = container.querySelector('.hero');
  Object.defineProperty(hero, 'offsetHeight', { value: 600 });

  window.scrollY = 200;
  fireEvent.scroll(window);
  await waitFor(() =>
    expect(hero.style.getPropertyValue('--scroll')).toBe('200px')
  );

  window.scrollY = 0;
});

test('main button goes to the projects section', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('link', { name: 'Explore My Work' })).toHaveAttribute(
    'href',
    '#projects'
  );
  expect(container.querySelectorAll('#projects .project')).toHaveLength(4);
});

test('GitHub button goes to the right profile', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'View GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/kmcleod81'
  );
});

test('project cards only show links that exist', () => {
  render(<App />);
  expect(screen.getAllByRole('link', { name: /^Source: / })).toHaveLength(4);
  expect(screen.getAllByRole('link', { name: /^Live demo: / })).toHaveLength(4);
});

test('choosing a technology filters the project cards', () => {
  const { container } = render(<App />);
  const results = () =>
    [...container.querySelectorAll('#projects .project h3')].map(
      (heading) => heading.textContent
    );
  const choose = (name) =>
    fireEvent.click(
      within(
        screen.getByRole('group', { name: 'Explore projects by technology' })
      ).getByRole('button', { name })
    );

  expect(results()).toHaveLength(4);

  choose('MySQL');
  expect(results()).toEqual(['Kick-Tout', 'Eat Da Burger!', 'Digital Dude']);
  expect(screen.getByRole('status')).toHaveTextContent(
    '3 projects using MySQL'
  );
  expect(screen.getByRole('button', { name: 'MySQL' })).toHaveAttribute(
    'aria-pressed',
    'true'
  );

  choose('Handlebars');
  expect(results()).toEqual(['Eat Da Burger!']);

  choose('React');
  expect(results()).toEqual(['Kick-Tout']);
  expect(screen.getByRole('status')).toHaveTextContent('1 project using React');

  choose('All');
  expect(results()).toHaveLength(4);
});

test('choosing an area shows its technologies', () => {
  const { container } = render(<App />);
  const names = () =>
    [...container.querySelectorAll('#technologies li')].map(
      (item) => item.textContent
    );
  const area = within(
    screen.getByRole('group', { name: 'Explore my toolkit by area' })
  );
  const choose = (name) => fireEvent.click(area.getByRole('button', { name }));

  expect(area.getAllByRole('button')).toHaveLength(6);
  expect(names()).toHaveLength(6);
  expect(names()).toContain('React');

  choose('Mobile Development');
  expect(names()).toEqual(['React Native', 'Expo', 'iOS', 'Android']);

  choose('All');
  expect(names()).toHaveLength(26);
  expect(container.querySelectorAll('#technologies li svg')).toHaveLength(26);
  expect(container.querySelectorAll('.technology-group h3')).toHaveLength(5);
});
