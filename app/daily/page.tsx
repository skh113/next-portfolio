import Daily from '@/components/daily';
import { getAllContents } from '@/lib/content';

export default async function DailyPage() {
  const posts = await getAllContents('daily');

  return (
    <section className='pb-20 pt-28 md:pt-40'>
      <div className='container max-w-3xl'>
        <h1 className='title mb-12'>Daily</h1>

        <Daily posts={posts} />
      </div>
    </section>
  );
}
