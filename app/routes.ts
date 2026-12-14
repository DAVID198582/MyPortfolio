import { type RouteConfig, index, route } from '@react-router/dev/routes';


export default [
  index('routes/home/index.tsx'),
  route('project', 'routes/project/index.tsx'),
  route('project-detail', 'routes/project/projectDetails.tsx'),
] satisfies RouteConfig;
