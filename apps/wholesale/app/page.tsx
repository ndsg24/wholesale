import { designMetadata } from '@conce/storefront/shared/designs/metadata';
import { StoreStructuredData } from '@conce/storefront/runtime/store-structured-data';
import { Landing } from '../src/views/proposals/landing';

export const generateMetadata = () => designMetadata('wholesale');

export default function Home() {
  return (
    <>
      <StoreStructuredData design="wholesale" includeQuestions={false} />
      <Landing />
    </>
  );
}
