import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * A utility function to conditionally join class names together.
 *
 * This function is a combination of `clsx` and `tailwind-merge`. It allows for
 * conditional class names and merges Tailwind CSS classes without style conflicts.
 *
 * @param {...ClassValue[]} inputs - A list of class values to merge. These can be strings,
 *   arrays, or objects with boolean keys.
 * @returns {string} A string of merged and optimized class names.
 *
 * @example
 * ```typescript
 * import { cn } from '@/lib/utils';
 *
 * const Button = ({ isPrimary, className, ...props }) => {
 *   const buttonClasses = cn(
 *     'px-4 py-2 rounded',
 *     { 'bg-blue-500 text-white': isPrimary },
 *     { 'bg-gray-200 text-gray-800': !isPrimary },
 *     'hover:bg-opacity-80',
 *     className
 *   );
 *   return <button className={buttonClasses} {...props} />;
 * };
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
