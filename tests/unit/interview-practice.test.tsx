import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { InterviewQuestionCard } from '../../src/components/interview-practice';
import type { InterviewQuestion } from '../../src/content/data';
import { ProgressProvider } from '../../src/progress/progress-context';

const question: InterviewQuestion = {
  id: 'Q001',
  number: 1,
  weekNumber: 1,
  prompt: 'What makes HTML semantic?',
  modelAnswerMarkdown: 'Semantic HTML uses elements whose names describe their purpose.',
  answerSourceDocumentId: 'doc-answer',
  occurrences: [
    {
      documentId: 'doc-question',
      sourcePath: 'week-01/day-01/learn.md',
      dayId: 'week-01-day-01',
      role: 'question'
    }
  ]
};

describe('InterviewQuestionCard', () => {
  it('closes a revealed model answer when the spoken-answer confirmation is unchecked', async () => {
    const user = userEvent.setup();
    render(
      <ProgressProvider>
        <InterviewQuestionCard question={question} />
      </ProgressProvider>
    );

    const confirmation = screen.getByRole('checkbox', {
      name: 'I answered this aloud before checking the model answer.'
    });
    const compare = screen.getByRole('button', { name: 'Compare with model answer' });

    expect(compare).toBeDisabled();
    await user.click(confirmation);
    await user.click(compare);
    expect(screen.getByText(/Semantic HTML uses elements/)).toBeVisible();

    await user.click(confirmation);

    expect(screen.queryByText(/Semantic HTML uses elements/)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Compare with model answer' })).toBeDisabled();
  });
});
