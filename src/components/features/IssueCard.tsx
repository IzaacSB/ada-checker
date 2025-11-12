import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, AlertCircle } from 'lucide-react';
import { Card, CardBody, Badge } from '../ui';
import { getSeverityColor } from '../../utils/helpers';
import type { AccessibilityIssue } from '../../types';
import { CodeSnippet } from './CodeSnippet';

export interface IssueCardProps {
  issue: AccessibilityIssue;
  onMarkFixed?: (issueId: string) => void;
}

export function IssueCard({ issue, onMarkFixed }: IssueCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="mb-3">
      <CardBody className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <h3 className="font-semibold text-slate-900">{issue.description}</h3>
              <Badge variant={
                issue.impact === 'critical' ? 'danger' :
                issue.impact === 'serious' ? 'warning' :
                issue.impact === 'moderate' ? 'warning' :
                'info'
              }>
                {issue.impact}
              </Badge>
            </div>

            <p className="text-sm text-slate-600 mb-3">{issue.help}</p>

            {issue.tags && issue.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {issue.tags.slice(0, 5).map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center gap-4 text-sm">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp className="h-4 w-4" />
                    Hide Details
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" />
                    Show Details ({issue.nodes.length} {issue.nodes.length === 1 ? 'instance' : 'instances'})
                  </>
                )}
              </button>

              {issue.helpUrl && (
                <a
                  href={issue.helpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium"
                >
                  Learn More
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}

              {onMarkFixed && (
                <button
                  onClick={() => onMarkFixed(issue.id)}
                  className="ml-auto text-green-600 hover:text-green-700 font-medium"
                >
                  Mark as Fixed
                </button>
              )}
            </div>
          </div>
        </div>

        {isExpanded && issue.nodes.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
            {issue.nodes.map((node, idx) => (
              <div key={idx} className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Element {idx + 1}: {node.target.join(' > ')}
                </p>
                <CodeSnippet code={node.html} language="html" />
                {node.failureSummary && (
                  <p className="mt-2 text-sm text-slate-600">
                    <span className="font-medium">Issue:</span> {node.failureSummary}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
