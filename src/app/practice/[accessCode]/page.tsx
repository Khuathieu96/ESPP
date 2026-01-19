/**
 * Student Practice Page (Access via code)
 * Route: /practice/[accessCode]
 */

import PracticeClient from './PracticeClient';

export default async function PracticePage({
  params,
}: {
  params: Promise<{ accessCode: string }>;
}) {
  const { accessCode } = await params;
  return <PracticeClient accessCode={accessCode} />;
}
