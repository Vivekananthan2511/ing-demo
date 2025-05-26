export type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';

export interface EndpointConfig {
  url: string;
  method: HttpMethod;
}

export interface EndPoints {
  [key: string]: EndpointConfig; 
}