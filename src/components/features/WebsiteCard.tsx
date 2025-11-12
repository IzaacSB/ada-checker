import { Globe, Trash2, Play, Calendar } from 'lucide-react';
import { Card, CardBody, Badge, Button } from '../ui';
import { formatDate, getDomain } from '../../utils/helpers';
import type { Website } from '../../types';

export interface WebsiteCardProps {
  website: Website;
  latestScore?: number;
  onScan: (websiteId: string) => void;
  onDelete: (websiteId: string) => void;
}

export function WebsiteCard({ website, latestScore, onScan, onDelete }: WebsiteCardProps) {
  return (
    <Card hover>
      <CardBody className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Globe className="h-5 w-5 text-primary-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-900 truncate">
                {website.name || getDomain(website.url)}
              </h3>
              <p className="text-sm text-slate-600 truncate">{website.url}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Added {formatDate(website.created_at)}
                </span>
                {website.last_scanned && (
                  <span>Last scan: {formatDate(website.last_scanned)}</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-3">
            {latestScore !== undefined && (
              <Badge
                variant={
                  latestScore >= 90
                    ? 'success'
                    : latestScore >= 70
                    ? 'warning'
                    : 'danger'
                }
              >
                Score: {latestScore}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-200">
          <Button
            size="sm"
            variant="primary"
            onClick={() => onScan(website.id)}
            className="flex-1"
          >
            <Play className="h-4 w-4 mr-1" />
            Scan Now
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDelete(website.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
